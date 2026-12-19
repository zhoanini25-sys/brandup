"""Bounded, provider-neutral text generation for the graduation demo.

Supported paths:
- Gemini native generateContent API.
- Qwen and DeepSeek OpenAI-compatible chat-completions APIs.

No provider SDK is required. Calls are bounded, do not retry ambiguous timeouts,
never automatically switch providers, and normalize failures without echoing
credentials or arbitrary upstream response bodies.
"""
from __future__ import annotations

import asyncio
import json
import re
from email.utils import parsedate_to_datetime
from datetime import datetime, timezone
from dataclasses import dataclass
from typing import Any
from urllib.parse import quote, urlsplit

import httpx

from app.ports.model_gateway import ModelProviderProfile


ProviderProfile = ModelProviderProfile


@dataclass(slots=True)
class ProviderFailure(Exception):
    code: str
    message: str
    status_code: int = 502
    retry_after_seconds: int | None = None

    def __str__(self) -> str:
        return self.message


MODEL_RE = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$")
ALLOWED_ROLES = {"system", "user", "assistant"}
MAX_MESSAGES = 40
MAX_MESSAGE_CHARS = 24_000
MAX_TOTAL_CHARS = 48_000
MAX_OUTPUT_TOKENS = 2048
MAX_RESPONSE_BYTES = 2_000_000
DEFAULT_OUTPUT_TOKENS = 512
DEFAULT_TIMEOUT_SECONDS = 75


class ModelGateway:
    """Small async HTTP gateway with intentionally conservative behavior."""

    def __init__(
        self,
        *,
        transport: httpx.AsyncBaseTransport | None = None,
        timeout_seconds: int = DEFAULT_TIMEOUT_SECONDS,
        max_concurrency: int = 3,
    ) -> None:
        self.timeout_seconds = max(10, min(int(timeout_seconds), 120))
        self._transport = transport
        self._semaphore = asyncio.Semaphore(max(1, min(max_concurrency, 8)))

    async def generate(
        self,
        *,
        profile: ProviderProfile,
        api_key: str,
        messages: list[dict[str, Any]],
        parameters: dict[str, Any] | None = None,
    ) -> dict[str, Any]:
        if not api_key or len(api_key) > 4096 or "\n" in api_key or "\r" in api_key:
            raise ProviderFailure("PROVIDER_CREDENTIAL_INVALID", "The provider credential is missing or invalid.", 422)
        clean_messages = validate_messages(messages)
        clean_parameters = validate_parameters(parameters or {})
        if not MODEL_RE.fullmatch(profile.model or ""):
            raise ProviderFailure("PROVIDER_MODEL_INVALID", "The configured model identifier is invalid.", 422)
        if profile.provider not in {"gemini", "qwen", "deepseek"}:
            raise ProviderFailure("PROVIDER_UNSUPPORTED", "This provider is not supported by the current gateway.", 422)
        url = endpoint_for(profile)

        try:
            await asyncio.wait_for(self._semaphore.acquire(), timeout=3)
        except TimeoutError as exc:
            raise ProviderFailure("PROVIDER_BUSY", "BrandUp is at its current AI concurrency limit. Try again shortly.", 503, 2) from exc
        try:
            timeout = httpx.Timeout(
                connect=8.0,
                read=float(self.timeout_seconds),
                write=15.0,
                pool=5.0,
            )
            async with httpx.AsyncClient(timeout=timeout, transport=self._transport, follow_redirects=False) as client:
                async with asyncio.timeout(self.timeout_seconds + 12):
                    response = await self._send_with_bounded_retry(
                        client,
                        url=url,
                        profile=profile,
                        api_key=api_key,
                        messages=clean_messages,
                        parameters=clean_parameters,
                    )
            return normalize_response(profile, response)
        except ProviderFailure:
            raise
        except (httpx.TimeoutException, TimeoutError) as exc:
            # Do not retry an ambiguous timeout: the provider may have processed
            # and billed the request even though BrandUp did not receive a reply.
            raise ProviderFailure(
                "PROVIDER_TIMEOUT",
                "The AI provider took too long to respond. No automatic retry was made; try again manually.",
                504,
            ) from exc
        except httpx.ConnectError as exc:
            raise ProviderFailure("PROVIDER_CONNECTION_FAILED", "BrandUp could not connect to the AI provider.", 502) from exc
        except httpx.RequestError as exc:
            raise ProviderFailure("PROVIDER_NETWORK_ERROR", "The connection to the AI provider failed.", 502) from exc
        except (ValueError, KeyError, TypeError, json.JSONDecodeError) as exc:
            raise ProviderFailure("PROVIDER_RESPONSE_INVALID", "The AI provider returned an unreadable response.", 502) from exc
        finally:
            self._semaphore.release()

    async def _send_with_bounded_retry(
        self,
        client: httpx.AsyncClient,
        *,
        url: str,
        profile: ProviderProfile,
        api_key: str,
        messages: list[dict[str, Any]],
        parameters: dict[str, Any],
    ) -> httpx.Response:
        headers = {"Accept": "application/json", "Content-Type": "application/json"}
        if profile.provider == "gemini":
            headers["x-goog-api-key"] = api_key
            payload = gemini_payload(messages, parameters)
        else:
            headers["Authorization"] = f"Bearer {api_key}"
            payload = openai_payload(profile.model, messages, parameters)

        for attempt in range(2):
            try:
                async with client.stream("POST", url, headers=headers, json=payload) as streamed:
                    chunks: list[bytes] = []
                    body_size = 0
                    async for chunk in streamed.aiter_bytes():
                        body_size += len(chunk)
                        if body_size > MAX_RESPONSE_BYTES:
                            raise ProviderFailure(
                                "PROVIDER_RESPONSE_TOO_LARGE",
                                "The AI provider response exceeded BrandUp's response-size limit.",
                                502,
                            )
                        chunks.append(chunk)
                    response = httpx.Response(
                        status_code=streamed.status_code,
                        headers=streamed.headers,
                        content=b"".join(chunks),
                        request=streamed.request,
                    )
            except httpx.ConnectError:
                if attempt == 0:
                    await asyncio.sleep(0.15)
                    continue
                raise
            if response.is_success:
                return response
            failure = classify_upstream_error(profile.provider, response)
            # A single short retry is allowed only for an explicit transient
            # response with an explicit short Retry-After. Quota/billing errors
            # and unknown 429s are returned immediately to prevent surprise spend.
            retry_after = failure.retry_after_seconds
            retryable_5xx = response.status_code in {500, 502, 503, 504}
            if attempt == 0 and retryable_5xx:
                if retry_after is not None:
                    if 0 < retry_after <= 1:
                        await asyncio.sleep(retry_after)
                        continue
                    raise failure
                await asyncio.sleep(0.15)
                continue
            if attempt == 0 and failure.code == "PROVIDER_RATE_LIMITED" and retry_after is not None and 0 < retry_after <= 1:
                await asyncio.sleep(retry_after)
                continue
            raise failure
        raise ProviderFailure("PROVIDER_UNAVAILABLE", "The AI provider is temporarily unavailable.", 503)


def validate_messages(messages: list[dict[str, Any]]) -> list[dict[str, str]]:
    if not isinstance(messages, list) or not messages or len(messages) > MAX_MESSAGES:
        raise ProviderFailure("AI_INPUT_INVALID", f"Provide between 1 and {MAX_MESSAGES} text messages.", 422)
    clean: list[dict[str, str]] = []
    total = 0
    for item in messages:
        if not isinstance(item, dict) or set(item) - {"role", "content"}:
            raise ProviderFailure("AI_INPUT_INVALID", "Each message must contain only role and text content.", 422)
        role, content = item.get("role"), item.get("content")
        if role not in ALLOWED_ROLES or not isinstance(content, str) or not content.strip():
            raise ProviderFailure("AI_INPUT_INVALID", "Messages need a supported role and non-empty text content.", 422)
        content = content.strip()
        if len(content) > MAX_MESSAGE_CHARS:
            raise ProviderFailure("AI_INPUT_TOO_LARGE", "A message exceeds the current text input limit.", 413)
        total += len(content)
        clean.append({"role": role, "content": content})
    if total > MAX_TOTAL_CHARS:
        raise ProviderFailure("AI_INPUT_TOO_LARGE", "The combined request exceeds the current text input limit.", 413)
    if not any(message["role"] == "user" for message in clean):
        raise ProviderFailure("AI_INPUT_INVALID", "At least one user message is required.", 422)
    return clean


def validate_parameters(parameters: dict[str, Any]) -> dict[str, int | float]:
    allowed = {"max_output_tokens", "temperature", "top_p"}
    if set(parameters) - allowed:
        raise ProviderFailure("AI_PARAMETERS_INVALID", "Unsupported generation parameters were supplied.", 422)
    max_tokens = parameters.get("max_output_tokens", DEFAULT_OUTPUT_TOKENS)
    temperature = parameters.get("temperature", 0.2)
    top_p = parameters.get("top_p", 0.95)
    if isinstance(max_tokens, bool) or not isinstance(max_tokens, int) or not 1 <= max_tokens <= MAX_OUTPUT_TOKENS:
        raise ProviderFailure("AI_PARAMETERS_INVALID", f"max_output_tokens must be between 1 and {MAX_OUTPUT_TOKENS}.", 422)
    if isinstance(temperature, bool) or not isinstance(temperature, (int, float)) or not 0 <= temperature <= 2:
        raise ProviderFailure("AI_PARAMETERS_INVALID", "temperature must be between 0 and 2.", 422)
    if isinstance(top_p, bool) or not isinstance(top_p, (int, float)) or not 0 < top_p <= 1:
        raise ProviderFailure("AI_PARAMETERS_INVALID", "top_p must be greater than 0 and at most 1.", 422)
    return {"max_output_tokens": max_tokens, "temperature": float(temperature), "top_p": float(top_p)}


def endpoint_for(profile: ProviderProfile) -> str:
    if profile.provider == "gemini":
        return f"https://generativelanguage.googleapis.com/v1beta/models/{quote(profile.model, safe='')}:generateContent"
    base = (profile.base_url or "").rstrip("/")
    try:
        parsed = urlsplit(base)
        hostname = (parsed.hostname or "").lower()
        port = parsed.port
    except ValueError as exc:
        raise ProviderFailure("PROVIDER_ENDPOINT_INVALID", "The provider endpoint is malformed.", 422) from exc
    if parsed.scheme != "https" or not hostname or parsed.username or parsed.password or parsed.query or parsed.fragment:
        raise ProviderFailure("PROVIDER_ENDPOINT_INVALID", "The provider endpoint must be a valid HTTPS URL.", 422)
    if port not in (None, 443):
        raise ProviderFailure("PROVIDER_ENDPOINT_INVALID", "Provider endpoints may use HTTPS on the standard port only.", 422)
    if profile.provider == "qwen":
        legacy_hosts = {
            "dashscope.aliyuncs.com",              # China (Beijing)
            "dashscope-intl.aliyuncs.com",         # Singapore
            "dashscope-us.aliyuncs.com",           # US (Virginia)
            "cn-hongkong.dashscope.aliyuncs.com",  # Hong Kong
        }
        allowed_host = hostname in legacy_hosts or hostname.endswith(".maas.aliyuncs.com")
        allowed_path = parsed.path.rstrip("/") == "/compatible-mode/v1"
        if not allowed_host or not allowed_path:
            raise ProviderFailure("PROVIDER_ENDPOINT_INVALID", "Use an official Alibaba Model Studio regional compatible-mode HTTPS endpoint.", 422)
    elif profile.provider == "deepseek":
        if hostname != "api.deepseek.com" or parsed.path not in {"", "/", "/v1"}:
            raise ProviderFailure("PROVIDER_ENDPOINT_INVALID", "Use the official DeepSeek API endpoint.", 422)
    return f"{base}/chat/completions"


def gemini_payload(messages: list[dict[str, str]], parameters: dict[str, int | float]) -> dict[str, Any]:
    system_parts = [m["content"] for m in messages if m["role"] == "system"]
    contents = [
        {"role": "model" if m["role"] == "assistant" else "user", "parts": [{"text": m["content"]}]}
        for m in messages if m["role"] != "system"
    ]
    payload: dict[str, Any] = {
        "contents": contents,
        "generationConfig": {
            "maxOutputTokens": parameters["max_output_tokens"],
            "temperature": parameters["temperature"],
            "topP": parameters["top_p"],
        },
    }
    if system_parts:
        payload["systemInstruction"] = {"parts": [{"text": "\n\n".join(system_parts)}]}
    return payload


def openai_payload(model: str, messages: list[dict[str, str]], parameters: dict[str, int | float]) -> dict[str, Any]:
    return {
        "model": model,
        "messages": messages,
        "max_tokens": parameters["max_output_tokens"],
        "temperature": parameters["temperature"],
        "top_p": parameters["top_p"],
        "stream": False,
    }


def _retry_after(response: httpx.Response) -> int | None:
    value = response.headers.get("retry-after")
    if not value:
        return None
    try:
        seconds = int(value)
        return max(0, min(seconds, 3600))
    except ValueError:
        try:
            when = parsedate_to_datetime(value)
            if when.tzinfo is None:
                when = when.replace(tzinfo=timezone.utc)
            return max(0, min(int((when - datetime.now(timezone.utc)).total_seconds()), 3600))
        except (TypeError, ValueError, OverflowError):
            return None


def classify_upstream_error(provider: str, response: httpx.Response) -> ProviderFailure:
    status_code = response.status_code
    retry_after = _retry_after(response)
    try:
        body = response.json()
    except ValueError:
        body = {}
    error = body.get("error", body) if isinstance(body, dict) else {}
    if isinstance(error, str):
        message = error
        code = ""
    elif isinstance(error, dict):
        message = str(error.get("message", ""))[:500]
        code = str(error.get("code", error.get("status", "")))[:100]
    else:
        message, code = "", ""
    lowered = f"{code} {message}".lower()
    if status_code == 401:
        hint = " For Qwen, make sure the API key was created in the same region as the configured endpoint." if provider == "qwen" else ""
        return ProviderFailure("PROVIDER_AUTH_FAILED", "The provider rejected the API key. Check the credential and provider account." + hint, 502)
    if status_code == 403:
        if provider == "qwen" and any(term in lowered for term in (
            "allocationquota.freetieronly", "allocationquota", "free quota only", "free quota exhausted",
        )):
            return ProviderFailure(
                "PROVIDER_QUOTA_EXHAUSTED",
                "Alibaba Model Studio reports that the free quota is exhausted or Free Quota Only has stopped this request. No paid fallback was attempted.",
                429,
            )
        return ProviderFailure("PROVIDER_ACCESS_DENIED", "The provider rejected access. For Qwen, confirm the API key and endpoint belong to the same region.", 502)
    if status_code == 402 or any(term in lowered for term in ("insufficient_balance", "insufficient_quota", "billing", "payment required")):
        return ProviderFailure("PROVIDER_BILLING_REQUIRED", "The provider reports that the account has no usable quota or balance. Check its billing and free-quota settings.", 402)
    if status_code == 429:
        quota_terms = (
            "quota exceeded", "quota_exhausted", "quotaexhausted", "allocationquota",
            "insufficient_quota", "free quota", "billing",
        )
        if any(term in lowered for term in quota_terms):
            return ProviderFailure("PROVIDER_QUOTA_EXHAUSTED", "The provider reports that its available quota is exhausted. BrandUp will not switch to a paid provider automatically.", 429)
        if "resource_exhausted" in lowered:
            return ProviderFailure("PROVIDER_RATE_OR_QUOTA_LIMITED", "The provider reports a resource limit. Check its rate limits and remaining quota before retrying.", 429, retry_after)
        return ProviderFailure("PROVIDER_RATE_LIMITED", "The provider is rate limiting requests. Wait and try again.", 429, retry_after)
    if status_code in {400, 404, 422}:
        return ProviderFailure("PROVIDER_REQUEST_REJECTED", "The provider rejected the request. Check the model identifier and supported request features.", 422)
    if status_code in {500, 502, 503, 504}:
        return ProviderFailure("PROVIDER_TEMPORARILY_UNAVAILABLE", "The provider is temporarily unavailable. Try again later.", 503, retry_after)
    return ProviderFailure("PROVIDER_REQUEST_FAILED", "The AI provider could not complete the request.", 502)


def normalize_response(profile: ProviderProfile, response: httpx.Response) -> dict[str, Any]:
    body = response.json()
    if profile.provider == "gemini":
        candidates = body.get("candidates") or []
        if not candidates:
            feedback = body.get("promptFeedback") or {}
            if feedback.get("blockReason"):
                raise ProviderFailure("PROVIDER_CONTENT_BLOCKED", "The provider blocked this prompt under its safety policy.", 422)
            raise ProviderFailure("PROVIDER_EMPTY_RESPONSE", "The provider returned no generated text.", 502)
        candidate = candidates[0]
        parts = (candidate.get("content") or {}).get("parts") or []
        text = "".join(str(part.get("text", "")) for part in parts if isinstance(part, dict))
        usage = body.get("usageMetadata") or {}
        finish_reason = candidate.get("finishReason")
        usage_out = {
            "inputTokens": usage.get("promptTokenCount"),
            "outputTokens": usage.get("candidatesTokenCount"),
            "totalTokens": usage.get("totalTokenCount"),
        }
    else:
        choices = body.get("choices") or []
        if not choices:
            raise ProviderFailure("PROVIDER_EMPTY_RESPONSE", "The provider returned no generated text.", 502)
        message = (choices[0].get("message") or {})
        content = message.get("content", "")
        if isinstance(content, list):
            text = "".join(str(part.get("text", "")) for part in content if isinstance(part, dict))
        else:
            text = content if isinstance(content, str) else ""
        usage = body.get("usage") or {}
        finish_reason = choices[0].get("finish_reason")
        usage_out = {
            "inputTokens": usage.get("prompt_tokens"),
            "outputTokens": usage.get("completion_tokens"),
            "totalTokens": usage.get("total_tokens"),
        }
    if not text.strip() and finish_reason not in {"SAFETY", "RECITATION"}:
        raise ProviderFailure("PROVIDER_EMPTY_RESPONSE", "The provider returned no generated text.", 502)
    return {
        "provider": profile.provider,
        "model": body.get("model", profile.model),
        "text": text,
        "finishReason": finish_reason,
        "usage": usage_out,
        "requestId": response.headers.get("x-request-id") or response.headers.get("request-id"),
    }
