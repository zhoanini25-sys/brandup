"""Bounded ASGI request buffering for reliable request-size enforcement.

The middleware checks Content-Length before reading and counts the actual
request stream as it arrives, so chunked or dishonest-length requests cannot
bypass the limit. Bodies at or below the configured limit are replayed to the
application unchanged. The small bounded buffer also avoids raising an
exception from inside Starlette's exception-handling stack.
"""
from __future__ import annotations

import re
from collections import deque

from starlette.responses import JSONResponse


class RequestBodyLimitMiddleware:
    def __init__(self, app, *, max_bytes: int = 1_048_576):
        if isinstance(max_bytes, bool) or not isinstance(max_bytes, int) or max_bytes < 1:
            raise ValueError("max_bytes must be a positive integer")
        self.app = app
        self.max_bytes = max_bytes

    async def __call__(self, scope, receive, send):
        if scope.get("type") != "http":
            await self.app(scope, receive, send)
            return

        headers = scope.get("headers", [])
        content_lengths = [value for key, value in headers if key.lower() == b"content-length"]
        transfer_encodings = [value for key, value in headers if key.lower() == b"transfer-encoding"]
        if len(content_lengths) > 1 or (content_lengths and transfer_encodings):
            await self._reject(scope, receive, send, 400, "INVALID_CONTENT_LENGTH", "The request content length is ambiguous.")
            return

        if content_lengths:
            raw_length = content_lengths[0]
            if not re.fullmatch(rb"[0-9]+", raw_length):
                await self._reject(scope, receive, send, 400, "INVALID_CONTENT_LENGTH", "The request content length is invalid.")
                return
            declared_length = int(raw_length)
            if declared_length > self.max_bytes:
                await self._too_large(scope, receive, send)
                return

        # Buffer only up to the configured cap. This keeps streaming receive
        # exceptions out of Starlette's ServerErrorMiddleware and gives clients
        # a deterministic 413 instead of a misleading 500.
        messages = deque()
        received_bytes = 0
        while True:
            message = await receive()
            message_type = message.get("type")
            messages.append(message)
            if message_type == "http.disconnect":
                break
            if message_type != "http.request":
                continue

            received_bytes += len(message.get("body", b""))
            if received_bytes > self.max_bytes:
                await self._too_large(scope, receive, send)
                return
            if not message.get("more_body", False):
                break

        async def replay_receive():
            if messages:
                return messages.popleft()
            return {"type": "http.disconnect"}

        await self.app(scope, replay_receive, send)

    async def _reject(self, scope, receive, send, status_code: int, code: str, message: str) -> None:
        response = JSONResponse(
            status_code=status_code,
            content={"detail": {"code": code, "message": message}},
        )
        await response(scope, receive, send)

    async def _too_large(self, scope, receive, send) -> None:
        response = JSONResponse(
            status_code=413,
            content={
                "detail": {
                    "code": "REQUEST_BODY_TOO_LARGE",
                    "message": "The request body exceeds BrandUp's configured size limit.",
                    "maxBytes": self.max_bytes,
                }
            },
        )
        await response(scope, receive, send)
