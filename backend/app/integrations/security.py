"""Input validation, OAuth state and provider request security helpers."""
from __future__ import annotations
import hashlib
import hmac
import ipaddress
import json
import re
import secrets
from urllib.parse import urlsplit

from fastapi import HTTPException


def digest(value: str) -> str:
    return hashlib.sha256(value.encode("utf-8")).hexdigest()


def canonical_json(value: dict) -> str:
    return json.dumps(value, sort_keys=True, separators=(",", ":"), ensure_ascii=False, allow_nan=False)


def verify_hmac(secret: str, raw: bytes, supplied: str, *, prefix: str = "") -> bool:
    if prefix and not (supplied or "").startswith(prefix):
        return False
    candidate = supplied[len(prefix):] if prefix else supplied
    if not re.fullmatch(r"[0-9a-fA-F]{64}", candidate or ""):
        return False
    expected = hmac.new(secret.encode("utf-8"), raw, hashlib.sha256).hexdigest()
    return hmac.compare_digest(expected, candidate.lower())


def safe_external_url(value: str, *, allow_local: bool = False) -> str:
    try:
        parsed = urlsplit(value.strip())
        port = parsed.port
    except (AttributeError, ValueError) as exc:
        raise HTTPException(status_code=422, detail={"code": "INTEGRATION_URL_INVALID", "message": "The integration endpoint URL is invalid."}) from exc
    host = (parsed.hostname or "").lower().rstrip(".")
    try:
        host_ip = ipaddress.ip_address(host) if host else None
    except ValueError:
        host_ip = None
    private_name = host in {"localhost", "localhost.localdomain"} or host.endswith((".localhost", ".local", ".internal", ".test"))
    private_address = bool(host_ip and (host_ip.is_private or host_ip.is_loopback))
    local_http = allow_local and parsed.scheme == "http" and (private_name or private_address)
    if parsed.scheme != "https" and not local_http:
        raise HTTPException(status_code=422, detail={"code": "INTEGRATION_URL_HTTPS_REQUIRED", "message": "Integration endpoints must use HTTPS. HTTP is permitted only for explicitly local development connectors."})
    if not host or parsed.username or parsed.password or parsed.fragment or (port is not None and not 1 <= port <= 65535):
        raise HTTPException(status_code=422, detail={"code": "INTEGRATION_URL_INVALID", "message": "The integration endpoint URL is invalid."})
    if any(ord(char) < 32 for char in value) or "\\" in value:
        raise HTTPException(status_code=422, detail={"code": "INTEGRATION_URL_INVALID", "message": "The integration endpoint URL contains invalid characters."})
    if private_name and not allow_local:
        raise HTTPException(status_code=422, detail={"code": "INTEGRATION_URL_HOST_FORBIDDEN", "message": "Private or local integration hosts are not permitted."})
    if host_ip:
        permitted_local_ip = allow_local and (host_ip.is_loopback or host_ip.is_private) and not (host_ip.is_link_local or host_ip.is_multicast or host_ip.is_unspecified or host_ip.is_reserved)
        if not host_ip.is_global and not permitted_local_ip:
            raise HTTPException(status_code=422, detail={"code": "INTEGRATION_URL_IP_FORBIDDEN", "message": "Use a public DNS hostname, or an explicitly enabled private development endpoint."})
    if ".." in host or not all(part and len(part) <= 63 for part in host.split(".")):
        raise HTTPException(status_code=422, detail={"code": "INTEGRATION_URL_INVALID", "message": "The integration endpoint hostname is invalid."})
    if port is not None and port not in (80, 443) and not allow_local:
        raise HTTPException(status_code=422, detail={"code": "INTEGRATION_URL_PORT_FORBIDDEN", "message": "Custom HTTPS ports are allowed only for explicitly enabled development connectors."})
    return value.strip().rstrip("/")


def new_secret(length: int = 32) -> str:
    return secrets.token_urlsafe(length)


def approval_target_identity(provider: str, credentials: dict, config: dict, external_account_id: str | None) -> dict:
    """Return only non-secret destination identity for immutable approval binding.

    Access tokens and passwords are deliberately excluded so routine token
    refreshes do not invalidate an approval. Endpoint/account changes do.
    """
    credentials = credentials if isinstance(credentials, dict) else {}
    config = config if isinstance(config, dict) else {}
    target = {"provider": provider, "account_id": external_account_id}
    if provider == "whatsapp":
        target["phone_number_id"] = config.get("phone_number_id")
        target["business_account_id"] = config.get("business_account_id")
    elif provider == "meta-business":
        target["page_id"] = config.get("page_id")
        target["instagram_account_id"] = config.get("instagram_account_id")
    elif provider == "bluesky":
        target["identifier"] = credentials.get("identifier")
    elif provider == "wordpress":
        target["site_url"] = credentials.get("site_url")
        target["username"] = credentials.get("username")
    elif provider == "webhooks":
        target["destination_url"] = credentials.get("destination_url")
    elif provider in {"changedetection", "nodered", "umami", "ollama"}:
        target["base_url"] = credentials.get("base_url")
        if provider == "umami":
            target["username"] = credentials.get("username")
    return target
