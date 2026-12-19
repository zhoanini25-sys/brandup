"""Run the dedicated BrandUp third-party integration delivery worker.

Start from the backend directory with: python -m app.worker
"""
import asyncio
import logging

from app.adapters.persistence.sqlalchemy.session import build_engine, build_session_factory
from app.core.config import get_settings
from app.integrations.gateway import IntegrationGateway
from app.workers.integration_dispatch import IntegrationDispatchWorker


async def main() -> None:
    settings = get_settings()
    if not settings.integrations_delivery_enabled:
        raise SystemExit("Set BRANDUP_INTEGRATIONS_DELIVERY_ENABLED=true only after provider setup and webhook/approval rehearsal.")
    if not settings.database_url or not settings.secret_key:
        raise SystemExit("A database URL and stable BRANDUP_SECRET_KEY are required.")
    engine = build_engine(settings.database_url)
    try:
        worker = IntegrationDispatchWorker(
            session_factory=build_session_factory(engine),
            master_secret=settings.secret_key.get_secret_value(),
            gateway=IntegrationGateway(timeout_seconds=settings.integrations_http_timeout_seconds),
            google_client_id=settings.google_oauth_client_id or "",
            google_client_secret=settings.google_oauth_client_secret.get_secret_value() if settings.google_oauth_client_secret else "",
            allow_local=settings.env in {"development", "test"},
        )
        logging.basicConfig(level=settings.log_level.upper())
        await worker.run_forever()
    finally:
        await engine.dispose()


if __name__ == "__main__":
    asyncio.run(main())
