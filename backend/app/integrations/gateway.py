"""Conservative HTTP adapters for supported third-party integration APIs.

Only fixed official API hosts are used for SaaS providers. User-configured hosts
are restricted to HTTPS and are used only for explicitly installed self-hosted
connectors (WordPress, changedetection, Node-RED, Umami and Ollama).
"""
from __future__ import annotations

import base64
import json
import re
import asyncio
import ipaddress
import socket
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
import time
from email.message import EmailMessage
from typing import Any
from urllib.parse import quote, urlsplit

import httpx

from app.integrations.security import safe_external_url


class IntegrationFailure(Exception):
    def __init__(self, code: str, message: str, *, retry_after: int | None = None,
                 unknown_outcome: bool = False, provider_status: int | None = None):
        super().__init__(message)
        self.code = code
        self.message = message
        self.retry_after = retry_after
        self.unknown_outcome = unknown_outcome
        self.provider_status = provider_status


def _retry_after(response: httpx.Response) -> int | None:
    raw = response.headers.get("retry-after", "")
    try:
        return max(1, min(int(raw), 3600))
    except (TypeError, ValueError):
        try:
            retry_at = parsedate_to_datetime(raw)
            return max(1, min(int(retry_at.timestamp() - time.time()), 3600))
        except (TypeError, ValueError, OverflowError):
            return None


def _json(response: httpx.Response) -> dict[str, Any]:
    try:
        value = response.json()
    except (ValueError, json.JSONDecodeError) as exc:
        raise IntegrationFailure("INTEGRATION_RESPONSE_INVALID", "The connected provider returned an invalid response.") from exc
    if isinstance(value, list):
        return {"items": value}
    if not isinstance(value, dict):
        raise IntegrationFailure("INTEGRATION_RESPONSE_INVALID", "The connected provider returned an unexpected response.")
    return value


def _check(response: httpx.Response, *, write: bool = False) -> dict[str, Any]:
    if response.status_code == 429:
        raise IntegrationFailure("INTEGRATION_RATE_LIMITED", "The provider rate limit was reached.", retry_after=_retry_after(response), provider_status=response.status_code)
    if response.status_code in {401, 403}:
        raise IntegrationFailure("INTEGRATION_CREDENTIAL_REJECTED", "The provider rejected the saved authorization. Reconnect the account.", provider_status=response.status_code)
    if response.status_code >= 500:
        raise IntegrationFailure("INTEGRATION_UPSTREAM_UNAVAILABLE", "The provider is temporarily unavailable.", unknown_outcome=write, provider_status=response.status_code)
    if not response.is_success:
        raise IntegrationFailure("INTEGRATION_REQUEST_REJECTED", "The provider rejected the requested operation.", provider_status=response.status_code)
    return _json(response) if response.content else {}


class IntegrationGateway:
    def __init__(self, *, timeout_seconds: int = 20, transport: httpx.AsyncBaseTransport | None = None,
                 max_concurrency: int = 8, max_response_bytes: int = 4 * 1024 * 1024):
        self.timeout_seconds = max(5, min(int(timeout_seconds), 60))
        self.transport = transport
        self.max_response_bytes = max(64 * 1024, min(int(max_response_bytes), 16 * 1024 * 1024))
        self._semaphore = asyncio.Semaphore(max(1, min(int(max_concurrency), 32)))

    async def _request(self, method: str, url: str, *, check_public_host: bool = False, allow_local: bool = False, **kwargs) -> httpx.Response:
        if check_public_host and self.transport is None:
            await _check_public_dns(url, allow_local=allow_local)
        timeout = httpx.Timeout(self.timeout_seconds, connect=min(8.0, self.timeout_seconds), write=10.0, pool=5.0)
        try:
            async with self._semaphore:
                async with httpx.AsyncClient(timeout=timeout, transport=self.transport, follow_redirects=False, trust_env=False) as client:
                    async with client.stream(method, url, **kwargs) as upstream:
                        declared = upstream.headers.get("content-length")
                        if declared and declared.isdigit() and int(declared) > self.max_response_bytes:
                            raise IntegrationFailure("INTEGRATION_RESPONSE_TOO_LARGE", "The provider response exceeded BrandUp's configured size limit.")
                        body = bytearray()
                        async for chunk in upstream.aiter_bytes():
                            body.extend(chunk)
                            if len(body) > self.max_response_bytes:
                                raise IntegrationFailure("INTEGRATION_RESPONSE_TOO_LARGE", "The provider response exceeded BrandUp's configured size limit.")
                        headers = dict(upstream.headers)
                        for name in ("content-length", "content-encoding", "transfer-encoding"):
                            headers.pop(name, None)
                        return httpx.Response(
                            status_code=upstream.status_code, headers=headers,
                            content=bytes(body), request=upstream.request,
                        )
        except IntegrationFailure:
            raise
        except (httpx.TimeoutException, TimeoutError) as exc:
            raise IntegrationFailure("INTEGRATION_TIMEOUT", "The provider did not respond before the timeout.", unknown_outcome=method.upper() not in {"GET", "HEAD"}) from None
        except httpx.RequestError as exc:
            raise IntegrationFailure("INTEGRATION_NETWORK_ERROR", "BrandUp could not reach the configured provider.", unknown_outcome=method.upper() not in {"GET", "HEAD"}) from None

    async def test(self, provider: str, credentials: dict[str, str], config: dict[str, Any], *, allow_local: bool = False) -> dict[str, Any]:
        if provider == "telegram":
            token = credentials["bot_token"]
            data = _check(await self._request("GET", f"https://api.telegram.org/bot{token}/getMe"))
            if data.get("ok") is not True or not isinstance(data.get("result"), dict):
                raise IntegrationFailure("INTEGRATION_CREDENTIAL_REJECTED", "Telegram did not validate this bot token.")
            bot = data["result"]
            return {"accountId": str(bot.get("id", "")), "accountName": "@" + str(bot.get("username", "bot")), "capabilities": ["message.send", "webhook.receive"]}
        if provider == "whatsapp":
            phone_id = _required(config, "phone_number_id")
            version = _graph_version(config)
            data = _check(await self._request("GET", f"https://graph.facebook.com/{version}/{quote(phone_id, safe='')}", params={"fields": "id,display_phone_number,verified_name"}, headers={"Authorization": f"Bearer {credentials['access_token']}"}))
            return {"accountId": str(data.get("id", phone_id)), "accountName": str(data.get("verified_name") or data.get("display_phone_number") or phone_id)}
        if provider == "meta-business":
            base = f"https://graph.facebook.com/{_graph_version(config)}"
            headers = {"Authorization": f"Bearer {credentials['access_token']}"}
            data = _check(await self._request("GET", base + "/me", params={"fields": "id,name"}, headers=headers))
            # Page tokens are distinct from the user token and are required for
            # Page publishing. Keep them only in the encrypted credential blob.
            page_data = _check(await self._request("GET", base + "/me/accounts", params={
                "fields": "id,name,access_token,instagram_business_account{id,username}",
                "limit": 100,
            }, headers=headers))
            pages = []
            page_tokens = dict(credentials.get("page_access_tokens") or {})
            instagram_accounts = {}
            for item in page_data.get("data", [])[:100]:
                page_id = str(item.get("id", ""))
                if not page_id:
                    continue
                page_name = str(item.get("name", ""))[:200]
                if item.get("access_token"):
                    page_tokens[page_id] = str(item["access_token"])
                instagram = item.get("instagram_business_account") or {}
                if instagram.get("id"):
                    instagram_accounts[str(instagram["id"])] = {"pageId": page_id, "username": str(instagram.get("username", ""))[:120]}
                pages.append({"id": page_id, "name": page_name, "instagramAccountId": str(instagram.get("id", "")) or None, "instagramUsername": str(instagram.get("username", "")) or None})
            return {
                "accountId": str(data.get("id", "")), "accountName": str(data.get("name", "Meta Business account")),
                "availablePages": pages, "page_access_tokens": page_tokens, "instagram_accounts": instagram_accounts,
            }
        if provider in {"google-business", "google-drive", "gmail", "calendar", "google-sheets", "google-search-console", "youtube"}:
            token_header = {"Authorization": f"Bearer {credentials['access_token']}"}
            # All Google OAuth connections receive the basic OpenID identity
            # scopes requested by BrandUp. Probe the service endpoint only
            # where the requested product scope permits a harmless read; do
            # not call Gmail getProfile with gmail.send-only consent or
            # CalendarList with calendar.events-only consent.
            identity = _check(await self._request("GET", "https://www.googleapis.com/oauth2/v3/userinfo", headers=token_header))
            if provider == "google-business":
                probe = _check(await self._request("GET", "https://mybusinessaccountmanagement.googleapis.com/v1/accounts", headers=token_header))
                accounts = probe.get("accounts") or []
                if not accounts:
                    raise IntegrationFailure("GOOGLE_BUSINESS_NO_ACCESSIBLE_ACCOUNTS", "Google authorized this account, but it has no accessible Business Profile accounts for the requested API. Confirm Business Profile access and account roles.")
                first = accounts[0]
                return {"accountId": str(first.get("name") or first.get("accountName") or identity.get("sub") or ""), "accountName": str(first.get("accountName") or identity.get("email") or "Google Business Profile"), "accessibleAccounts": min(len(accounts), 100)}
            if provider == "google-drive":
                _check(await self._request("GET", "https://www.googleapis.com/drive/v3/files", headers=token_header, params={"pageSize": 1, "fields": "files(id)"}))
            elif provider == "calendar":
                _check(await self._request("GET", "https://www.googleapis.com/calendar/v3/calendars/primary/events", headers=token_header, params={"maxResults": 1, "singleEvents": True, "orderBy": "startTime"}))
            elif provider == "google-search-console":
                _check(await self._request("GET", "https://www.googleapis.com/webmasters/v3/sites", headers=token_header))
            elif provider == "youtube":
                _check(await self._request("GET", "https://www.googleapis.com/youtube/v3/channels", headers=token_header, params={"part": "id,snippet", "mine": "true"}))
            # Gmail uses only gmail.send, which intentionally does not grant
            # mailbox/profile reads. The OAuth callback verifies the exact
            # send scope; the first real approved send exercises that method.
            account_id = identity.get("sub") or identity.get("email")
            account_name = identity.get("email") or identity.get("name") or provider
            return {"accountId": str(account_id or "google-account"), "accountName": str(account_name)}
        if provider == "bluesky":
            if not credentials.get("identifier") or not credentials.get("app_password"):
                return {"accountName": "Public Bluesky API", "accountId": "public", "capabilities": ["posts.read"]}
            data = _check(await self._request("POST", "https://bsky.social/xrpc/com.atproto.server.createSession", json={"identifier": credentials["identifier"], "password": credentials["app_password"]}))
            return {"accountId": str(data.get("did", "")), "accountName": str(data.get("handle", credentials["identifier"]))}
        if provider == "wordpress":
            base = safe_external_url(credentials["site_url"], allow_local=allow_local)
            auth = (credentials["username"], credentials["application_password"])
            data = _check(await self._request("GET", base + "/wp-json/wp/v2/users/me", params={"context": "edit"}, auth=auth, check_public_host=True, allow_local=allow_local))
            return {"accountId": str(data.get("id", "")), "accountName": str(data.get("name") or data.get("slug") or credentials["username"])}
        if provider in {"changedetection", "nodered", "umami", "ollama"}:
            base = safe_external_url(credentials["base_url"], allow_local=allow_local)
            headers = {}
            if credentials.get("api_key"):
                headers["x-api-key"] = credentials["api_key"]
            if credentials.get("access_token"):
                headers["Authorization"] = f"Bearer {credentials['access_token']}"
            if provider == "changedetection":
                data = _check(await self._request("GET", base + "/api/v1/watch", headers=headers, check_public_host=True, allow_local=allow_local))
            elif provider == "nodered":
                data = _check(await self._request("GET", base + "/flows", headers=headers, check_public_host=True, allow_local=allow_local))
            elif provider == "umami":
                data = _check(await self._request("POST", base + "/api/auth/login", json={"username": credentials["username"], "password": credentials["password"]}, check_public_host=True, allow_local=allow_local))
                return {"accountId": str(config.get("website_id", "")), "accountName": "Umami analytics", "sessionToken": str(data.get("token", ""))}
            else:
                data = _check(await self._request("GET", base + "/api/tags", check_public_host=True, allow_local=allow_local))
            return {"accountId": str(config.get("website_id", "")), "accountName": str(data.get("name") or provider)}
        if provider == "webhooks":
            destination = safe_external_url(credentials["destination_url"], allow_local=allow_local)
            response = await self._request("HEAD", destination, check_public_host=True, allow_local=allow_local)
            if response.status_code >= 500 or response.status_code in {401, 403}:
                _check(response)
            return {"accountId": destination, "accountName": urlsplit(destination).hostname or "Webhook destination"}
        if provider in {"openstreetmap", "open-food-facts", "world-bank", "gdelt", "wikimedia-commons", "rss"}:
            return {"accountId": "public", "accountName": "Public data source"}
        raise IntegrationFailure("INTEGRATION_PROVIDER_UNSUPPORTED", "This integration provider is not supported by the backend.")

    async def query(self, provider: str, capability: str, payload: dict[str, Any], credentials: dict[str, Any], config: dict[str, Any], *, allow_local: bool = False) -> dict[str, Any]:
        """Execute a bounded, read-only integration query or local model request."""
        auth = {"Authorization": f"Bearer {credentials['access_token']}"} if credentials.get("access_token") else {}
        if provider == "google-business":
            if capability == "business.accounts.read":
                data = _check(await self._request("GET", "https://mybusinessaccountmanagement.googleapis.com/v1/accounts", headers=auth, params={"pageSize": min(100, max(1, int(payload.get("limit", 25)))), **({"pageToken": payload["page_token"]} if payload.get("page_token") else {})}))
                return {"items": data.get("accounts", [])[:100], "nextPageToken": data.get("nextPageToken")}
            account = _resource_id(payload, "account_id", "accounts")
            if capability == "business.locations.read":
                params = {"readMask": "name,title,storefrontAddress,phoneNumbers,websiteUri,metadata,regularHours,primaryCategory", "pageSize": min(100, max(1, int(payload.get("limit", 25))))}
                if payload.get("page_token"):
                    params["pageToken"] = payload["page_token"]
                data = _check(await self._request("GET", f"https://mybusinessbusinessinformation.googleapis.com/v1/accounts/{quote(account, safe='')}/locations", headers=auth, params=params))
                return {"items": data.get("locations", [])[:100], "nextPageToken": data.get("nextPageToken"), "totalSize": data.get("totalSize")}
            if capability == "business.reviews.read":
                location = _resource_id(payload, "location_id", "locations")
                params = {"pageSize": min(50, max(1, int(payload.get("limit", 25)))), "orderBy": payload.get("order_by", "updateTime desc")}
                if payload.get("page_token"):
                    params["pageToken"] = payload["page_token"]
                data = _check(await self._request("GET", f"https://mybusiness.googleapis.com/v4/accounts/{quote(account, safe='')}/locations/{quote(location, safe='')}/reviews", headers=auth, params=params))
                return {"items": data.get("reviews", [])[:50], "nextPageToken": data.get("nextPageToken"), "averageRating": data.get("averageRating"), "totalReviewCount": data.get("totalReviewCount")}
        if provider == "meta-business" and capability == "insights.read":
            page_id = _required(config, "page_id")
            page_token = (credentials.get("page_access_tokens") or {}).get(page_id)
            if not page_token:
                raise IntegrationFailure("INTEGRATION_PAGE_TOKEN_MISSING", "Run the Meta connection test and select an authorized Page before requesting Insights.")
            metrics = payload.get("metrics", ["page_total_media_view_unique", "page_post_engagements"])
            period = payload.get("period", "day")
            params = {"metric": ",".join(metrics), "period": period}
            if payload.get("date_preset"):
                params["date_preset"] = payload["date_preset"]
            else:
                params.update({"since": payload["since"], "until": payload["until"]})
            data = _check(await self._request("GET", f"https://graph.facebook.com/{_graph_version(config)}/{quote(page_id, safe='')}/insights", headers={"Authorization": f"Bearer {page_token}"}, params=params))
            return {"items": data.get("data", [])[:10], "paging": data.get("paging", {})}
        if provider == "google-drive" and capability == "drive.files.read":
            params = {"pageSize": min(100, max(1, int(payload.get("limit", 25)))), "fields": "files(id,name,mimeType,modifiedTime,webViewLink),nextPageToken", "orderBy": "modifiedTime desc"}
            if payload.get("q"):
                params["q"] = str(payload["q"])[:500]
            if payload.get("page_token"):
                params["pageToken"] = str(payload["page_token"])[:2000]
            data = _check(await self._request("GET", "https://www.googleapis.com/drive/v3/files", headers=auth, params=params))
            return {"items": data.get("files", [])[:100], "nextPageToken": data.get("nextPageToken")}
        if provider == "calendar" and capability == "calendar.events.read":
            calendar_id = quote(str(payload.get("calendar_id") or "primary"), safe="")
            params = {"maxResults": min(100, max(1, int(payload.get("limit", 25)))), "singleEvents": True, "orderBy": "startTime"}
            for field in ("timeMin", "timeMax", "pageToken"):
                if payload.get(field):
                    params[field] = str(payload[field])[:200]
            data = _check(await self._request("GET", f"https://www.googleapis.com/calendar/v3/calendars/{calendar_id}/events", headers=auth, params=params))
            return {"items": data.get("items", [])[:100], "nextPageToken": data.get("nextPageToken")}
        if provider == "google-sheets" and capability == "sheets.values.read":
            spreadsheet_id = _required(payload, "spreadsheet_id") if payload.get("spreadsheet_id") else _required(config, "spreadsheet_id")
            range_value = _string(payload, "range", 200)
            url = f"https://sheets.googleapis.com/v4/spreadsheets/{quote(spreadsheet_id, safe='')}/values/{quote(range_value, safe='!:$')}"
            data = _check(await self._request("GET", url, headers=auth, params={"valueRenderOption": "FORMATTED_VALUE", "dateTimeRenderOption": "FORMATTED_STRING"}))
            return {"range": data.get("range"), "majorDimension": data.get("majorDimension"), "values": (data.get("values") or [])[:500]}
        if provider == "google-search-console" and capability == "search_console.query":
            site_url = _string(payload, "site_url", 500)
            from datetime import date
            start_date, end_date = str(payload.get("start_date", "")), str(payload.get("end_date", ""))
            try:
                start = date.fromisoformat(start_date); end = date.fromisoformat(end_date)
            except ValueError as exc:
                raise IntegrationFailure("INTEGRATION_PAYLOAD_INVALID", "Search Console dates must use YYYY-MM-DD.") from exc
            if start > end or (end - start).days > 500:
                raise IntegrationFailure("INTEGRATION_PAYLOAD_INVALID", "Search Console date range must be chronological and no longer than 500 days.")
            dimensions = payload.get("dimensions", ["query"])
            if not isinstance(dimensions, list) or len(dimensions) > 5 or any(item not in {"query", "page", "country", "device", "searchAppearance", "date"} for item in dimensions):
                raise IntegrationFailure("INTEGRATION_PAYLOAD_INVALID", "Search Console dimensions contain an unsupported value.")
            site = quote(site_url, safe="")
            body = {"startDate": start_date, "endDate": end_date, "dimensions": dimensions, "rowLimit": min(25000, max(1, int(payload.get("limit", 1000))))}
            data = _check(await self._request("POST", f"https://www.googleapis.com/webmasters/v3/sites/{site}/searchAnalytics/query", headers=auth, json=body))
            return {"rows": data.get("rows", [])[:25000], "responseAggregationType": data.get("responseAggregationType")}
        if provider == "youtube" and capability == "youtube.channel.read":
            params = {"part": "id,snippet,statistics", "mine": "true"}
            data = _check(await self._request("GET", "https://www.googleapis.com/youtube/v3/channels", headers=auth, params=params))
            return {"items": data.get("items", [])[:50], "pageInfo": data.get("pageInfo", {})}
        if provider in {"changedetection", "nodered", "umami", "ollama"}:
            base = safe_external_url(credentials["base_url"], allow_local=allow_local)
            headers = {}
            if credentials.get("api_key"):
                headers["x-api-key"] = credentials["api_key"]
            if credentials.get("access_token"):
                headers["Authorization"] = f"Bearer {credentials['access_token']}"
            if provider == "changedetection" and capability == "watches.list":
                data = _check(await self._request("GET", base + "/api/v1/watch", headers=headers, check_public_host=True, allow_local=allow_local))
                items = data.get("data", data.get("watches", data.get("items", [])))
                if isinstance(items, dict):
                    items = [{"uuid": key, **value} for key, value in items.items() if isinstance(value, dict)]
                safe_fields = {"uuid", "tag", "url", "last_checked", "last_changed", "last_error", "last_error_status_code", "last_check_status", "paused"}
                safe_items = [{key: value for key, value in item.items() if key in safe_fields} for item in items[:100] if isinstance(item, dict)] if isinstance(items, list) else []
                return {"items": safe_items}
            if provider == "nodered" and capability == "flows.list":
                data = _check(await self._request("GET", base + "/flows", headers=headers, check_public_host=True, allow_local=allow_local))
                items = data.get("items", data if isinstance(data, list) else [])
                safe_fields = {"id", "type", "name", "z", "disabled"}
                safe_items = [{key: value for key, value in item.items() if key in safe_fields} for item in items[:100] if isinstance(item, dict)] if isinstance(items, list) else []
                return {"items": safe_items}
            if provider == "umami" and capability == "analytics.stats.read":
                website_id = _string(config, "website_id", 200)
                login = _check(await self._request("POST", base + "/api/auth/login", json={"username": credentials["username"], "password": credentials["password"]}, check_public_host=True, allow_local=allow_local))
                token = str(login.get("token", ""))
                if not token:
                    raise IntegrationFailure("UMAMI_AUTH_INVALID", "Umami did not return an authenticated API session.")
                end_at = payload.get("end_at")
                start_at = payload.get("start_at")
                if not isinstance(start_at, int) or not isinstance(end_at, int) or start_at >= end_at or end_at - start_at > 366 * 24 * 60 * 60 * 1000:
                    raise IntegrationFailure("INTEGRATION_PAYLOAD_INVALID", "Umami analytics requires a bounded start_at/end_at Unix-millisecond range.")
                data = _check(await self._request("GET", base + f"/api/websites/{quote(website_id, safe='')}/stats", headers={"Authorization": f"Bearer {token}"}, params={"startAt": start_at, "endAt": end_at, "unit": "day"}, check_public_host=True, allow_local=allow_local))
                return {"stats": data}
            if provider == "ollama" and capability == "models.list":
                data = _check(await self._request("GET", base + "/api/tags", headers=headers, check_public_host=True, allow_local=allow_local))
                return {"models": data.get("models", [])[:100]}
            if provider == "ollama" and capability == "model.generate":
                model = _string(payload, "model", 120)
                prompt = _string(payload, "prompt", 12000)
                data = _check(await self._request("POST", base + "/api/generate", headers=headers, json={"model": model, "prompt": prompt, "stream": False, "options": {"num_predict": min(1024, max(1, int(payload.get("max_tokens", 512))))}, "keep_alive": "5m"}, check_public_host=True, allow_local=allow_local))
                return {"model": data.get("model", model), "response": str(data.get("response", ""))[:20000], "done": bool(data.get("done", False)), "totalDuration": data.get("total_duration")}
        raise IntegrationFailure("INTEGRATION_CAPABILITY_NOT_READY", "This read capability is not enabled for the connected provider.")


    async def deliver(self, provider: str, capability: str, payload: dict[str, Any], credentials: dict[str, str], config: dict[str, Any], *, allow_local: bool = False) -> dict[str, Any]:
        auth = {"Authorization": f"Bearer {credentials['access_token']}"} if credentials.get("access_token") else {}
        if provider == "google-business" and capability == "business.posts.create":
            account = _resource_id(payload, "account_id", "accounts")
            location = _resource_id(payload, "location_id", "locations")
            body = {
                "languageCode": str(payload.get("language_code", "en")),
                "summary": _string(payload, "summary", 1500),
                "topicType": "STANDARD",
            }
            if payload.get("call_to_action"):
                action = payload["call_to_action"]
                body["callToAction"] = {"actionType": action["action_type"], "url": action["url"]}
            data = _check(await self._request("POST", f"https://mybusiness.googleapis.com/v4/accounts/{quote(account, safe='')}/locations/{quote(location, safe='')}/localPosts", headers=auth, json=body), write=True)
            return {"remoteId": str(data.get("name", "")), "state": data.get("state"), "topicType": data.get("topicType", "STANDARD")}
        if provider == "telegram" and capability == "message.send":
            chat_id = str(payload.get("chat_id") or config.get("chat_id") or "")
            text = _string(payload, "text", 4096)
            if not chat_id:
                raise IntegrationFailure("INTEGRATION_DESTINATION_REQUIRED", "Set the Telegram chat ID before sending.")
            data = _check(await self._request("POST", f"https://api.telegram.org/bot{credentials['bot_token']}/sendMessage", json={"chat_id": chat_id, "text": text, "disable_web_page_preview": True}), write=True)
            if data.get("ok") is not True or not isinstance(data.get("result"), dict) or not data["result"].get("message_id"):
                raise IntegrationFailure("TELEGRAM_MESSAGE_REJECTED", "Telegram did not confirm that the message was accepted.")
            result = data["result"]
            return {"remoteId": str(result.get("message_id", "")), "chatId": str((result.get("chat") or {}).get("id", chat_id))}
        if provider == "telegram" and capability == "document.send":
            raise IntegrationFailure("INTEGRATION_CAPABILITY_NOT_READY", "Document delivery requires a stored artifact reference and is not enabled in this release.")
        if provider == "whatsapp" and capability == "message.send":
            phone_id = _required(config, "phone_number_id")
            recipient = _string(payload, "to", 40)
            if not re.fullmatch(r"\+?[1-9]\d{7,14}", recipient):
                raise IntegrationFailure("INTEGRATION_RECIPIENT_INVALID", "Use a valid international-format WhatsApp recipient number.")
            allowed = config.get("recipient_allowlist")
            if not isinstance(allowed, list) or not allowed:
                raise IntegrationFailure("WHATSAPP_RECIPIENT_ALLOWLIST_REQUIRED", "Add at least one approved WhatsApp recipient before sending messages.")
            if recipient not in allowed:
                raise IntegrationFailure("INTEGRATION_RECIPIENT_NOT_ALLOWED", "This WhatsApp recipient is not in the connection allowlist.")
            body = _string(payload, "text", 4096)
            data = _check(await self._request("POST", f"https://graph.facebook.com/{_graph_version(config)}/{quote(phone_id, safe='')}/messages", headers={"Authorization": f"Bearer {credentials['access_token']}"}, json={"messaging_product": "whatsapp", "recipient_type": "individual", "to": recipient, "type": "text", "text": {"preview_url": False, "body": body}}), write=True)
            message = (data.get("messages") or [{}])[0]
            return {"remoteId": str(message.get("id", "")), "recipient": recipient}
        if provider == "bluesky" and capability == "post.create":
            session = _check(await self._request("POST", "https://bsky.social/xrpc/com.atproto.server.createSession", json={"identifier": credentials["identifier"], "password": credentials["app_password"]}))
            text_value = _string(payload, "text", 300)
            record = {"$type": "app.bsky.feed.post", "text": text_value, "createdAt": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z")}
            data = _check(await self._request("POST", "https://bsky.social/xrpc/com.atproto.repo.createRecord", headers={"Authorization": f"Bearer {session['accessJwt']}"}, json={"repo": session["did"], "collection": "app.bsky.feed.post", "record": record}), write=True)
            return {"remoteId": str(data.get("uri", "")), "cid": str(data.get("cid", "")), "handle": str(session.get("handle", ""))}
        if provider == "meta-business" and capability == "page.publish":
            page_id = _required(config, "page_id")
            text_value = _string(payload, "text", 5000)
            page_token = (credentials.get("page_access_tokens") or {}).get(page_id)
            if not page_token:
                raise IntegrationFailure("INTEGRATION_PAGE_TOKEN_MISSING", "Refresh the Meta connection and select a Page BrandUp is authorized to manage.")
            data = _check(await self._request("POST", f"https://graph.facebook.com/{_graph_version(config)}/{quote(page_id, safe='')}/feed", headers={"Authorization": f"Bearer {page_token}"}, data={"message": text_value}), write=True)
            return {"remoteId": str(data.get("id", "")), "platform": "facebook"}
        if provider == "meta-business" and capability == "instagram.publish":
            account_id = _required(config, "instagram_account_id")
            image_url = safe_external_url(_string(payload, "image_url", 2000), allow_local=False)
            caption = str(payload.get("caption", ""))[:2200]
            instagram_link = (credentials.get("instagram_accounts") or {}).get(account_id)
            page_id = str(config.get("page_id") or (instagram_link or {}).get("pageId") or "")
            page_token = (credentials.get("page_access_tokens") or {}).get(page_id)
            if not page_token or not instagram_link:
                raise IntegrationFailure("INTEGRATION_INSTAGRAM_ACCOUNT_NOT_LINKED", "Refresh Meta account access and select an Instagram professional account linked to an authorized Page.")
            base = f"https://graph.facebook.com/{_graph_version(config)}"
            container = _check(await self._request("POST", f"{base}/{quote(account_id, safe='')}/media", headers={"Authorization": f"Bearer {page_token}"}, data={"image_url": image_url, "caption": caption}), write=True)
            creation_id = str(container.get("id", ""))
            if not creation_id:
                raise IntegrationFailure("INTEGRATION_PROVIDER_RESPONSE_INVALID", "Meta did not return a media container ID.", unknown_outcome=True)
            published = _check(await self._request("POST", f"{base}/{quote(account_id, safe='')}/media_publish", headers={"Authorization": f"Bearer {page_token}"}, data={"creation_id": creation_id}), write=True)
            return {"remoteId": str(published.get("id", "")), "containerId": creation_id, "platform": "instagram"}
        if provider == "google-drive" and capability == "drive.files.create":
            content_text = payload.get("content_text", "")
            mime_type = str(payload.get("mime_type") or ("text/plain" if content_text else "application/octet-stream"))[:120]
            metadata = {"name": _string(payload, "name", 200), "mimeType": mime_type}
            if payload.get("folder_id"):
                metadata["parents"] = [str(payload["folder_id"])[:200]]
            auth = {"Authorization": f"Bearer {credentials['access_token']}"}
            if content_text:
                if not isinstance(content_text, str) or len(content_text.encode("utf-8")) > 512_000:
                    raise IntegrationFailure("INTEGRATION_PAYLOAD_INVALID", "Drive content is limited to 512 KB of UTF-8 text.")
                if not (mime_type.startswith("text/") or mime_type in {"application/json", "application/xml", "application/x-ndjson"}):
                    raise IntegrationFailure("INTEGRATION_MIME_TYPE_UNSUPPORTED", "Drive text uploads support UTF-8 text, JSON, XML or NDJSON MIME types only.")
                boundary = "brandup_" + secrets.token_hex(16)
                metadata_part = json.dumps(metadata, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
                media_part = content_text.encode("utf-8")
                body = (
                    b"--" + boundary.encode() + b"\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n"
                    + metadata_part + b"\r\n--" + boundary.encode() + b"\r\nContent-Type: "
                    + mime_type.encode("ascii", "ignore") + b"\r\n\r\n" + media_part
                    + b"\r\n--" + boundary.encode() + b"--\r\n"
                )
                response = await self._request(
                    "POST", "https://www.googleapis.com/upload/drive/v3/files",
                    headers={**auth, "Content-Type": f"multipart/related; boundary={boundary}"},
                    params={"uploadType": "multipart", "fields": "id,name,mimeType,webViewLink"},
                    content=body,
                )
            else:
                response = await self._request(
                    "POST", "https://www.googleapis.com/drive/v3/files", headers=auth,
                    params={"fields": "id,name,mimeType,webViewLink"}, json=metadata,
                )
            data = _check(response, write=True)
            return {"remoteId": str(data.get("id", "")), "name": data.get("name"), "mimeType": data.get("mimeType"), "webViewLink": data.get("webViewLink")}
        if provider == "gmail" and capability == "gmail.messages.send":
            message = EmailMessage()
            message["To"] = _string(payload, "to", 254)
            message["Subject"] = _string(payload, "subject", 200)
            message.set_content(_string(payload, "text", 20000))
            raw = base64.urlsafe_b64encode(message.as_bytes()).decode("ascii").rstrip("=")
            data = _check(await self._request("POST", "https://gmail.googleapis.com/gmail/v1/users/me/messages/send", headers={"Authorization": f"Bearer {credentials['access_token']}"}, json={"raw": raw}), write=True)
            return {"remoteId": str(data.get("id", "")), "threadId": str(data.get("threadId", ""))}
        if provider == "calendar" and capability == "calendar.events.create":
            event = {"summary": _string(payload, "summary", 300), "description": str(payload.get("description", ""))[:4000], "start": payload.get("start"), "end": payload.get("end")}
            if not isinstance(event["start"], dict) or not isinstance(event["end"], dict):
                raise IntegrationFailure("INTEGRATION_PAYLOAD_INVALID", "Calendar start and end must be explicit dateTime/date values.")
            data = _check(await self._request("POST", "https://www.googleapis.com/calendar/v3/calendars/primary/events", headers={"Authorization": f"Bearer {credentials['access_token']}"}, json=event), write=True)
            return {"remoteId": str(data.get("id", "")), "htmlLink": str(data.get("htmlLink", ""))}
        if provider == "google-sheets" and capability == "sheets.values.append":
            sheet_id = _string(payload if payload.get("spreadsheet_id") else {"spreadsheet_id": config.get("spreadsheet_id")}, "spreadsheet_id", 200)
            range_value = _string(payload, "range", 200)
            values = payload.get("values")
            if not isinstance(values, list) or not values or len(values) > 500 or any(not isinstance(row, list) or len(row) > 100 for row in values):
                raise IntegrationFailure("INTEGRATION_PAYLOAD_INVALID", "Provide 1–500 spreadsheet rows with at most 100 cells each.")
            url = f"https://sheets.googleapis.com/v4/spreadsheets/{quote(sheet_id, safe='')}/values/{quote(range_value, safe='!:$')}:append"
            data = _check(await self._request("POST", url, headers={"Authorization": f"Bearer {credentials['access_token']}"}, params={"valueInputOption": "RAW", "insertDataOption": "INSERT_ROWS"}, json={"values": values}), write=True)
            return {"updatedRange": (data.get("updates") or {}).get("updatedRange", ""), "updatedRows": (data.get("updates") or {}).get("updatedRows", 0)}
        if provider == "wordpress" and capability in {"posts.create_draft", "posts.publish"}:
            base = safe_external_url(credentials["site_url"], allow_local=allow_local)
            status = "draft" if capability == "posts.create_draft" else "publish"
            data = _check(await self._request("POST", base + "/wp-json/wp/v2/posts", auth=(credentials["username"], credentials["application_password"]), json={"title": _string(payload, "title", 300), "content": _string(payload, "content", 30000), "status": status}, check_public_host=True, allow_local=allow_local), write=True)
            return {"remoteId": str(data.get("id", "")), "link": str(data.get("link", "")), "status": status}
        if provider == "changedetection" and capability == "watches.create":
            base = safe_external_url(credentials["base_url"], allow_local=allow_local)
            target = safe_external_url(_string(payload, "url", 2000), allow_local=False)
            title = str(payload.get("title", ""))[:200]
            headers = {"x-api-key": credentials["api_key"]}
            data = _check(await self._request("POST", base + "/api/v1/watch", headers=headers, json={"url": target, "tag": title} if title else {"url": target}, check_public_host=True, allow_local=allow_local), write=True)
            watch_id = data.get("uuid") or data.get("watch_id") or data.get("id")
            return {"remoteId": str(watch_id or ""), "url": target, "title": title}
        if provider == "nodered" and capability == "flows.trigger":
            base = safe_external_url(credentials["base_url"], allow_local=allow_local)
            path = _required(config, "trigger_path")
            if not re.fullmatch(r"/[A-Za-z0-9_./-]{1,200}", path) or ".." in path.split("/") or "//" in path:
                raise IntegrationFailure("INTEGRATION_CONFIGURATION_INVALID", "Node-RED trigger path is not a permitted path.")
            headers = {"Authorization": f"Bearer {credentials['access_token']}"} if credentials.get("access_token") else {}
            data = _check(await self._request("POST", base + path, headers=headers, json=payload.get("data", {}), check_public_host=True, allow_local=allow_local), write=True)
            # Node-RED HTTP-in flows may echo credentials or other sensitive
            # state. Persist only the dispatch acknowledgement, never the raw
            # arbitrary flow response.
            return {"status": "triggered"}
        if provider == "webhooks" and capability == "webhook.deliver":
            destination = safe_external_url(credentials["destination_url"], allow_local=allow_local)
            signing_secret = credentials.get("signing_secret", "")
            if not isinstance(signing_secret, str) or len(signing_secret) < 32:
                raise IntegrationFailure("WEBHOOK_SIGNING_SECRET_REQUIRED", "A signing secret of at least 32 characters is required for outbound webhooks.")
            body = {"id": str(payload.get("event_id", "")), "type": _string(payload, "event_type", 120), "occurredAt": str(payload.get("occurred_at", "")), "data": payload.get("data", {})}
            encoded = json.dumps(body, sort_keys=True, separators=(",", ":"), ensure_ascii=False).encode()
            headers = {"Content-Type": "application/json", "X-BrandUp-Event": body["type"]}
            import hashlib, hmac
            headers["X-BrandUp-Signature-256"] = "sha256=" + hmac.new(signing_secret.encode(), encoded, hashlib.sha256).hexdigest()
            response = await self._request("POST", destination, content=encoded, headers=headers, check_public_host=True, allow_local=allow_local)
            _check(response, write=True)
            # Do not echo an arbitrary webhook consumer response into BrandUp's
            # UI, audit table or delivery metadata.
            return {"httpStatus": response.status_code}
        raise IntegrationFailure("INTEGRATION_CAPABILITY_NOT_READY", "This capability is not yet enabled for live execution.")


def _resource_id(payload: dict[str, Any], key: str, resource_type: str) -> str:
    value = str(payload.get(key, "")).strip()
    prefix = resource_type + "/"
    if value.startswith(prefix):
        value = value[len(prefix):]
    if not re.fullmatch(r"[A-Za-z0-9_-]{1,200}", value):
        raise IntegrationFailure("INTEGRATION_PAYLOAD_INVALID", f"The field '{key}' must be a valid {resource_type.rstrip('s')} identifier.")
    return value


def _required(data: dict[str, str], key: str) -> str:
    value = str(data.get(key, "")).strip()
    if not value:
        raise IntegrationFailure("INTEGRATION_CONFIGURATION_INCOMPLETE", f"The integration is missing required setting: {key}.")
    return value


def _string(data: dict[str, Any], key: str, maximum: int) -> str:
    value = data.get(key)
    if not isinstance(value, str) or not value.strip() or len(value) > maximum:
        raise IntegrationFailure("INTEGRATION_PAYLOAD_INVALID", f"The field '{key}' must be a non-empty string of at most {maximum} characters.")
    return value.strip()


def _graph_version(config: dict[str, Any]) -> str:
    version = str(config.get("graph_api_version", "v27.0"))
    if not re.fullmatch(r"v\d{1,2}\.\d{1,2}", version):
        raise IntegrationFailure("INTEGRATION_CONFIGURATION_INVALID", "Meta Graph API version must look like v25.0.")
    return version


async def _check_public_dns(url: str, *, allow_local: bool = False) -> None:
    host = urlsplit(url).hostname or ""
    if allow_local and host in {"localhost", "localhost.localdomain"}:
        return
    try:
        records = await asyncio.wait_for(asyncio.to_thread(socket.getaddrinfo, host, None, type=socket.SOCK_STREAM), timeout=3)
        addresses = {item[4][0] for item in records}
        if not addresses:
            raise ValueError("empty DNS result")
        for address in addresses:
            ip = ipaddress.ip_address(address.split("%", 1)[0])
            if not ip.is_global:
                if not (allow_local and (ip.is_private or ip.is_loopback) and not (ip.is_link_local or ip.is_multicast or ip.is_unspecified)):
                    raise ValueError("non-public address")
    except Exception as exc:
        raise IntegrationFailure("INTEGRATION_ENDPOINT_REJECTED", "The integration endpoint did not resolve exclusively to public network addresses.") from exc
