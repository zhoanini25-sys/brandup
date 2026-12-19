"""Structured JSON logging with a small stdlib-only footprint."""
import json
import logging
import re
from datetime import datetime, timezone


class HttpxSecretRedactionFilter(logging.Filter):
    """Redact provider credentials embedded in HTTPX's request URL log lines.

    Telegram embeds bot tokens in URL paths; Meta's OAuth token exchange uses
    sensitive query parameters. HTTPX logs full URLs at INFO by default, so
    sanitizing exceptions alone does not protect production logs.
    """
    _TELEGRAM_PATH = re.compile(r"(https?://api\.telegram\.org/bot)[A-Za-z0-9:_-]+", re.IGNORECASE)
    _QUERY_VALUE = re.compile(r"([?&][^=&#\s]+=)([^&#\s]*)")

    def filter(self, record: logging.LogRecord) -> bool:
        try:
            message = record.getMessage()
        except Exception:
            return True
        message = self._TELEGRAM_PATH.sub(r"\1[REDACTED]", message)
        message = self._QUERY_VALUE.sub(r"\1[REDACTED]", message)
        record.msg = message
        record.args = ()
        return True


class JsonFormatter(logging.Formatter):
    def format(self, record: logging.LogRecord) -> str:
        payload = {
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "level": record.levelname.lower(),
            "logger": record.name,
            "message": record.getMessage(),
        }
        if hasattr(record, "request_id"):
            payload["requestId"] = record.request_id
        if hasattr(record, "path"):
            payload["path"] = record.path
        if record.exc_info:
            payload["exceptionType"] = record.exc_info[0].__name__ if record.exc_info[0] else "Exception"
        return json.dumps(payload, ensure_ascii=False, separators=(",", ":"))


def configure_logging(level: str) -> None:
    handler = logging.StreamHandler()
    handler.addFilter(HttpxSecretRedactionFilter())
    handler.setFormatter(JsonFormatter())
    root = logging.getLogger()
    root.handlers.clear()
    root.addHandler(handler)
    root.setLevel(level.upper())
