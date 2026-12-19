"""Compatibility exports for the canonical SQLAlchemy adapter factories."""
from functools import lru_cache

from sqlalchemy.ext.asyncio import AsyncEngine

from app.adapters.persistence.sqlalchemy.session import build_engine, build_session_factory
from app.core.config import get_settings


@lru_cache(maxsize=1)
def get_engine() -> AsyncEngine | None:
    url = get_settings().database_url
    return build_engine(url) if url else None


@lru_cache(maxsize=1)
def get_session_factory():
    engine = get_engine()
    return build_session_factory(engine) if engine else None
