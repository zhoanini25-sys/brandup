"""OAuth access-token refresh and secret-document helpers."""
from __future__ import annotations
import json
import time
from typing import Any
import httpx

from app.adapters.secrets.sqlalchemy_aesgcm import SqlAlchemyAesGcmSecretVault
from app.integrations.gateway import IntegrationFailure, _check
from app.integrations.security import canonical_json


async def load_credentials(vault: SqlAlchemyAesGcmSecretVault, workspace_id: str, secret_ref: str) -> dict[str, Any]:
    value = await vault.get(workspace_id=workspace_id, secret_ref=secret_ref)
    try:
        parsed = json.loads(value)
    except ValueError as exc:
        raise IntegrationFailure("INTEGRATION_SECRET_INVALID", "The saved provider credential record is unreadable.") from exc
    if not isinstance(parsed, dict):
        raise IntegrationFailure("INTEGRATION_SECRET_INVALID", "The saved provider credential record is invalid.")
    return parsed


async def refresh_google_credentials(
    credentials: dict[str, Any], *, client_id: str, client_secret: str,
    transport: httpx.AsyncBaseTransport | None = None,
) -> dict[str, Any]:
    if not isinstance(credentials.get("access_token"), str) or not credentials.get("access_token", "").strip():
        raise IntegrationFailure("OAUTH_RECONNECT_REQUIRED", "This Google authorization has no usable access token. Reconnect the account.")
    expires_at = int(credentials.get("expires_at", 0) or 0)
    # A usable access token remains valid until its expiry buffer is reached,
    # even when Google did not issue a refresh token (for example, a consent
    # flow where offline access was not granted). Require re-consent only when
    # refresh is actually needed.
    if expires_at > int(time.time()) + 180:
        return credentials
    refresh_token = credentials.get("refresh_token")
    if not refresh_token:
        raise IntegrationFailure("OAUTH_RECONNECT_REQUIRED", "This Google authorization has expired and has no refresh token. Reconnect the account with offline access enabled.")
    timeout = httpx.Timeout(15, connect=8)
    try:
        async with httpx.AsyncClient(timeout=timeout, transport=transport, follow_redirects=False, trust_env=False) as client:
            response = await client.post("https://oauth2.googleapis.com/token", data={
                "client_id": client_id, "client_secret": client_secret,
                "refresh_token": refresh_token, "grant_type": "refresh_token",
            })
    except (httpx.RequestError, httpx.TimeoutException) as exc:
        raise IntegrationFailure("OAUTH_REFRESH_NETWORK_ERROR", "Google token refresh could not reach the provider.") from exc
    data = _check(response)
    if not data.get("access_token"):
        raise IntegrationFailure("OAUTH_REFRESH_INVALID", "Google did not return a refreshed access token.")
    updated = dict(credentials)
    updated["access_token"] = str(data["access_token"])
    updated["expires_at"] = int(time.time()) + int(data.get("expires_in", 3600))
    if data.get("refresh_token"):
        updated["refresh_token"] = str(data["refresh_token"])
    return updated


async def save_credentials(vault: SqlAlchemyAesGcmSecretVault, *, workspace_id: str, secret_ref: str, credentials: dict[str, Any]) -> None:
    await vault.put(workspace_id=workspace_id, secret_id=secret_ref, value=canonical_json(credentials))
