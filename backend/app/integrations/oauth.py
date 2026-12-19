"""OAuth 2.0 authorization-code helpers (Google PKCE; Meta state + app secret)."""
from __future__ import annotations

import base64
import hashlib
import secrets
from urllib.parse import urlencode

import httpx

from app.integrations.catalog import SPECS
from app.integrations.gateway import IntegrationFailure, _check

GOOGLE_AUTHORIZE = "https://accounts.google.com/o/oauth2/v2/auth"
GOOGLE_TOKEN = "https://oauth2.googleapis.com/token"
META_AUTHORIZE = "https://www.facebook.com/{version}/dialog/oauth"
META_TOKEN = "https://graph.facebook.com/{version}/oauth/access_token"


def pkce_pair() -> tuple[str, str]:
    verifier = secrets.token_urlsafe(64)
    challenge = base64.urlsafe_b64encode(hashlib.sha256(verifier.encode()).digest()).decode().rstrip("=")
    return verifier, challenge


def authorization_url(provider: str, *, client_id: str, redirect_uri: str, state: str, challenge: str, meta_graph_version: str = "v27.0") -> str:
    if provider not in SPECS:
        raise ValueError("Unsupported OAuth provider")
    spec = SPECS[provider]
    if spec.oauth_family == "google":
        query = {
            "client_id": client_id, "redirect_uri": redirect_uri, "response_type": "code",
            "scope": "openid email profile " + " ".join(spec.scopes), "state": state,
            "access_type": "offline", "prompt": "consent", "include_granted_scopes": "true",
            "code_challenge": challenge, "code_challenge_method": "S256",
        }
        return GOOGLE_AUTHORIZE + "?" + urlencode(query)
    if spec.oauth_family == "meta":
        query = {
            "client_id": client_id, "redirect_uri": redirect_uri, "response_type": "code",
            "scope": ",".join(spec.scopes), "state": state,
        }
        return META_AUTHORIZE.format(version=meta_graph_version) + "?" + urlencode(query)
    raise ValueError("Provider does not support OAuth")


async def exchange_code(
    provider: str, *, code: str, verifier: str, redirect_uri: str,
    client_id: str, client_secret: str | None,
    transport: httpx.AsyncBaseTransport | None = None,
    meta_graph_version: str = "v27.0",
) -> dict:
    if provider not in SPECS:
        raise IntegrationFailure("OAUTH_PROVIDER_UNSUPPORTED", "This provider does not support OAuth.")
    spec = SPECS[provider]
    timeout = httpx.Timeout(20, connect=8)
    try:
        async with httpx.AsyncClient(timeout=timeout, transport=transport, follow_redirects=False, trust_env=False) as client:
            if spec.oauth_family == "google":
                response = await client.post(GOOGLE_TOKEN, data={
                    "code": code, "client_id": client_id, "client_secret": client_secret or "",
                    "redirect_uri": redirect_uri, "grant_type": "authorization_code", "code_verifier": verifier,
                })
            elif spec.oauth_family == "meta":
                response = await client.get(META_TOKEN.format(version=meta_graph_version), params={
                    "client_id": client_id, "client_secret": client_secret or "",
                    "redirect_uri": redirect_uri, "code": code,
                })
            else:
                raise IntegrationFailure("OAUTH_PROVIDER_UNSUPPORTED", "This provider does not support OAuth.")
    except IntegrationFailure:
        raise
    except (httpx.RequestError, httpx.TimeoutException) as exc:
        raise IntegrationFailure("OAUTH_EXCHANGE_NETWORK_ERROR", "The OAuth provider could not be reached to exchange the authorization code.") from None
    data = _check(response)
    if not data.get("access_token"):
        raise IntegrationFailure("OAUTH_TOKEN_MISSING", "The provider did not return an access token.")
    return data


async def exchange_meta_long_lived_token(
    short_lived_token: str, *, client_id: str, client_secret: str,
    transport: httpx.AsyncBaseTransport | None = None, meta_graph_version: str = "v27.0",
) -> dict:
    """Exchange a Meta OAuth short-lived user token for its long-lived form."""
    timeout = httpx.Timeout(20, connect=8)
    async with httpx.AsyncClient(timeout=timeout, transport=transport, follow_redirects=False, trust_env=False) as client:
        try:
            response = await client.get(META_TOKEN.format(version=meta_graph_version), params={
                "grant_type": "fb_exchange_token", "client_id": client_id,
                "client_secret": client_secret, "fb_exchange_token": short_lived_token,
            })
        except (httpx.RequestError, httpx.TimeoutException) as exc:
            raise IntegrationFailure("OAUTH_TOKEN_EXCHANGE_NETWORK_ERROR", "Meta's long-lived token exchange could not reach the provider.") from None
    data = _check(response)
    if not data.get("access_token"):
        raise IntegrationFailure("OAUTH_LONG_LIVED_TOKEN_MISSING", "Meta did not return a long-lived access token.")
    return data
