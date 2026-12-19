"""Typed, validated application configuration. Secrets are never logged."""
from functools import lru_cache
import os
from typing import Literal

from pydantic import Field, SecretStr, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_prefix="BRANDUP_",
        env_file=None if os.getenv("BRANDUP_IGNORE_DOTENV") == "1" else ".env",
        extra="ignore",
        enable_decoding=False,
    )

    env: Literal["development", "test", "staging", "production"] = "development"
    service_name: str = "brandup-api"
    api_prefix: str = "/api/v1"
    log_level: str = "INFO"
    database_url: str | None = None
    redis_url: str | None = None
    allowed_origins: list[str] = Field(default_factory=list)
    trusted_hosts: list[str] = Field(default_factory=lambda: ["localhost", "127.0.0.1"])
    auth_mode: Literal["disabled", "oidc", "session"] = "disabled"
    secret_key: SecretStr | None = None
    session_cookie_name: str = "brandup_session"
    session_ttl_hours: int = Field(default=24, ge=1, le=720)
    login_rate_limit: int = Field(default=5, ge=1, le=30)  # Per normalized email.
    login_ip_rate_limit: int = Field(default=30, ge=5, le=300)
    login_rate_window_seconds: int = Field(default=900, ge=60, le=86400)
    provider_timeout_seconds: int = Field(default=75, ge=10, le=120)
    provider_max_concurrency: int = Field(default=3, ge=1, le=8)
    ai_profile_rate_limit: int = Field(default=5, ge=1, le=60)
    ai_profile_rate_window_seconds: int = Field(default=60, ge=10, le=3600)
    invitation_accept_rate_limit: int = Field(default=10, ge=1, le=100)
    invitation_accept_rate_window_seconds: int = Field(default=900, ge=60, le=86400)
    request_body_max_bytes: int = Field(default=1_048_576, ge=65_536, le=8_388_608)
    public_base_url: str | None = None
    google_oauth_client_id: str | None = None
    google_oauth_client_secret: SecretStr | None = None
    meta_oauth_client_id: str | None = None
    meta_oauth_client_secret: SecretStr | None = None
    meta_graph_api_version: str = "v27.0"
    integrations_http_timeout_seconds: int = Field(default=20, ge=5, le=60)
    integrations_delivery_enabled: bool = False
    oauth_state_ttl_seconds: int = Field(default=600, ge=120, le=1800)
    public_source_rate_limit: int = Field(default=30, ge=1, le=300)
    public_source_rate_window_seconds: int = Field(default=60, ge=10, le=3600)

    @field_validator("google_oauth_client_id", "meta_oauth_client_id", mode="before")
    @classmethod
    def blank_oauth_ids_are_unconfigured(cls, value):
        if value is None:
            return None
        normalized = str(value).strip()
        return normalized or None

    @field_validator("google_oauth_client_secret", "meta_oauth_client_secret", mode="before")
    @classmethod
    def blank_oauth_secrets_are_unconfigured(cls, value):
        if value is None:
            return None
        if isinstance(value, SecretStr):
            return value if value.get_secret_value().strip() else None
        return value if str(value).strip() else None

    @field_validator("api_prefix")
    @classmethod
    def normalize_prefix(cls, value: str) -> str:
        value = "/" + value.strip("/")
        if ".." in value or "//" in value:
            raise ValueError("Invalid API prefix")
        return value

    @field_validator("meta_graph_api_version")
    @classmethod
    def validate_meta_graph_version(cls, value: str) -> str:
        import re
        if not re.fullmatch(r"v\d{1,2}\.\d{1,2}", value):
            raise ValueError("Meta Graph API version must look like v27.0")
        return value

    @field_validator("session_cookie_name")
    @classmethod
    def validate_cookie_name(cls, value: str) -> str:
        import re
        if not re.fullmatch(r"[A-Za-z0-9_-]{1,64}", value):
            raise ValueError("Invalid session cookie name")
        return value

    @field_validator("allowed_origins", "trusted_hosts", mode="before")
    @classmethod
    def split_csv(cls, value):
        if isinstance(value, str):
            return [part.strip() for part in value.split(",") if part.strip()]
        return value

    def validate_production_security(self) -> None:
        if self.env == "production":
            if self.auth_mode == "disabled":
                raise ValueError("Authentication cannot be disabled in production")
            if not self.database_url or not self.database_url.startswith("postgresql+asyncpg://"):
                raise ValueError("A PostgreSQL async connection URL is required in production")
            if self.auth_mode != "session":
                raise ValueError("Only the implemented session identity adapter may be enabled in production")
            if not self.redis_url or not self.redis_url.startswith(("redis://", "rediss://")):
                raise ValueError("A Redis URL is required for production login rate limiting")
            if not self.secret_key or len(self.secret_key.get_secret_value()) < 43:
                raise ValueError("A high-entropy secret key (at least 32 random bytes, base64url encoded) is required in production")
            if any(ch.isspace() for ch in self.secret_key.get_secret_value()):
                raise ValueError("Production secret keys must not contain whitespace")
            if self.session_ttl_hours > 72:
                raise ValueError("Production browser sessions may not exceed 72 hours")
            if not self.session_cookie_name.startswith("__Host-"):
                raise ValueError("Production session cookies must use the __Host- prefix")
            if not self.allowed_origins or any("*" in origin for origin in self.allowed_origins):
                raise ValueError("Explicit non-wildcard CORS origins are required in production")
            from urllib.parse import urlsplit
            for origin in self.allowed_origins:
                parsed = urlsplit(origin)
                if parsed.scheme != "https" or not parsed.netloc or parsed.path or parsed.query or parsed.fragment:
                    raise ValueError("Production CORS values must be exact HTTPS origins without paths")
            if not self.public_base_url:
                raise ValueError("BRANDUP_PUBLIC_BASE_URL must be configured in production")
            from urllib.parse import urlsplit
            public_url = urlsplit(self.public_base_url)
            if public_url.scheme != "https" or not public_url.hostname or public_url.username or public_url.password or public_url.path or public_url.query or public_url.fragment:
                raise ValueError("Production public_base_url must be an exact HTTPS origin")
            if not self.trusted_hosts or all(host in {"localhost", "127.0.0.1"} for host in self.trusted_hosts):
                raise ValueError("Explicit production trusted hosts are required")
            for host in self.trusted_hosts:
                if host == "*" or host.startswith("*.") or "://" in host or "/" in host or any(ch.isspace() for ch in host):
                    raise ValueError("Production trusted hosts must be exact hostnames without schemes, paths or wildcards")
            if (self.google_oauth_client_id is None) != (self.google_oauth_client_secret is None):
                raise ValueError("Google OAuth client ID and secret must be configured together")
            if (self.meta_oauth_client_id is None) != (self.meta_oauth_client_secret is None):
                raise ValueError("Meta OAuth client ID and secret must be configured together")


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    settings = Settings()
    settings.validate_production_security()
    return settings
