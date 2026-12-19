# BrandUp backend integration contracts

This document is the boundary between the static/demo frontend and the future BrandUp backend. The frontend must call only the first-party BrandUp API. It must never call an agent runtime, model provider, scraper, bot framework, database, or external integration directly from the browser.

## 1. Runtime boundary

```text
BrandUp browser UI
  ├─ app.js (current demo controller; progressively split by feature)
  ├─ BrandUpApi (HTTP transport)
  ├─ BrandUpContracts (normalized domain models)
  └─ BrandUpServices (domain service adapters)
          │ HTTPS / JSON / SSE / signed artifact URLs
          ▼
BrandUp API / application backend
  ├─ Authentication, authorization, workspaces, quotas and audit
  ├─ Domain services and async job queue
  ├─ Agent runtime adapter (OpenWorker OR LangGraph initially)
  ├─ LiteLLM gateway → Gemini / Qwen / other approved models
  ├─ Langfuse tracing and evaluation
  ├─ Connectors and collection workers
  ├─ Spatial services → PostGIS / Overpass / Nominatim / Martin
  ├─ Document workers → PPTX / PDF / CSV
  └─ Durable storage, cache, event bus and secret manager
```

OpenWorker's current SDK documentation explicitly assigns UI, authentication and user/session ownership to the host app while the harness owns the agent loop, model calls, tool use, streaming, approvals and durable sessions. It also describes the SDK as under active development; pin and test a specific version before adopting it. See [OpenWorker Harness SDK](https://github.com/andrewyng/openworker/blob/main/harness/README.md).

## 2. Frontend transport

`assets/js/api-client.js` is the only HTTP transport. It provides:

- Root-relative API routes; no arbitrary URL paths supplied by UI data.
- Same-origin API base by default. Cross-origin API hosts must be explicitly allowlisted.
- HTTPS-only remote API bases; HTTP is accepted only for localhost development.
- Request IDs, JSON serialization, native `FormData`/`Blob` handling, timeouts and abort signals.
- Optional in-memory access-token and CSRF-token callbacks. Do not wire either callback to browser persistent storage.
- Idempotency-key support for operations that can be safely retried.
- Normalized API errors with HTTP status, error code, request ID, details and `Retry-After`.
- No automatic retry of mutations. The caller must decide whether a retry is safe and reuse the original idempotency key.

`assets/js/api-contracts.js` defines normalized status enums and shape validators. `assets/js/api-services.js` exposes domain-shaped service adapters. `assets/js/brandup-runtime.js` creates `window.BrandUpRuntime.api` and `.services` in hosted HTTP(S) mode, while skipping initialization for the static `file://` demonstration. The bootstrap itself makes no network request; a service call is the point at which a request begins.


## 2.1 Implemented identity and workspace endpoints

The backend now implements the first identity slice:

- `POST /auth/login`: accepts normalized email/password; sets an opaque HttpOnly session cookie and returns a CSRF token plus the user's workspaces.
- `GET /session`: returns the authenticated profile/workspaces and refreshes the CSRF token (one previous-token overlap is retained to avoid multi-tab races).
- `POST /session/logout`: revokes the current session and clears the cookie.
- `POST /session/workspace`: switches only to a current active membership.
- `GET /profile`, `PATCH /profile`, `POST /profile/password` and `/profile/sessions` session management routes.
- `GET /workspaces`, `GET /workspaces/{id}` and `POST /workspaces`.

The cookie is SameSite=Lax and HttpOnly; production adds Secure and requires HTTPS. Cookie-authenticated mutations require `X-CSRF-Token` and an allowed `Origin`. Passwords use Argon2id; only hashes of session/CSRF tokens are persisted. Login throttling uses Redis in production and fails closed if the shared limiter is unavailable. The in-memory limiter is development/test-only.

The graduation frontend still retains a file-only local preview mode; hosted backend mode uses the session API. Public registration, invitation acceptance, email verification and password-reset email delivery are not implemented.

## 3. Standard response shapes

### Paginated list

```json
{
  "items": [],
  "nextCursor": null
}
```

Use cursor pagination for all growing datasets. Accept a bounded `limit` (default 25, hard maximum 100). Do not expose unbounded `offset` scans to the browser for high-volume records.

### Error

Use a stable problem response, preferably `application/problem+json`:

```json
{
  "type": "https://brandup.example/problems/validation",
  "title": "Validation failed",
  "status": 422,
  "code": "VALIDATION_ERROR",
  "requestId": "req_...",
  "errors": { "field": ["Reason"] }
}
```

### Agent run

```json
{
  "id": "run_...",
  "workspaceId": "ws_...",
  "title": "Review nearby competitors",
  "status": "queued",
  "progress": 0,
  "createdAt": "2026-12-17T00:00:00Z",
  "updatedAt": "2026-12-17T00:00:00Z",
  "result": null,
  "error": null
}
```

Allowed states: `queued`, `running`, `waiting_approval`, `completed`, `failed`, `cancelled`. State transitions must be enforced by the backend, not by UI buttons. **Demo implementation:** `POST /api/v1/agent/runs` currently accepts `{ "task": "...", "title": "optional" }`, requires `agent.run`, `tools.execute` and `business.read`, and returns a persisted `completed` run synchronously. The deterministic run uses the workspace business profile and the same campaign-brief builder exposed through `/agent-tools`; its result marks `simulation: true` and `externalSideEffects: false`. An optional `Idempotency-Key` header (8–200 characters) makes retries safe: the same key and payload return the original run, while the same key with different input returns `409`. `GET /api/v1/agent/runs` is cursor-paginated; `GET /api/v1/agent/runs/{id}` is tenant-scoped. This is deliberately not yet a real model-backed or queued Agent runtime; streaming, cancellation, retries, approvals and real execution remain future work.

### Notifications, integrations and providers

- Notification: `id`, normalized `type`, `title`, `message`, `unread`, `createdAt`, optional navigation `target`.
- Integration: `id`, `provider`, `label`, `status`, `workspaceId`, `capabilities`, optional `connectedAt`. Statuses: `disconnected`, `pending`, `connected`, `degraded`, `error`, `revoked`.
- AI provider profile: `id`, `displayName`, `provider`, `model`, `baseUrl`, `default`, `enabled`, `credentialConfigured`. Never return the credential value or a masked reversible copy.
- Implemented provider routes: `GET/POST /ai/providers`, `PATCH/DELETE /ai/providers/{id}`, `POST /ai/providers/{id}/default`, write-only `PUT/DELETE /ai/providers/{id}/credential`, `POST /ai/providers/{id}/credential/rotate`, `GET /ai/providers/{id}/models`, and `POST /ai/providers/{id}/test`.
- Text generation: `POST /ai/generate` accepts `{ "profile_id": "...", "messages": [{"role":"user","content":"..."}], "parameters": {"max_output_tokens": 512} }`. It returns normalized `provider`, `model`, `text`, `finishReason`, `usage`, `requestId` and `profileId`. Supported model paths are native Gemini text generation and OpenAI-compatible Qwen/DeepSeek chat completions. No streaming, multimodal content or tool/function calling is exposed by this adapter yet.
- AI usage: `GET /ai/usage` returns paginated provider/model/token-usage audit records for the active workspace. Provider connection tests consume usage and are recorded too.

### Third-party integration control plane (Iteration 11)

The backend now implements a separate integration domain under `/api/v1/integrations`. Do not equate a provider card or prepared capability with a live operation. `GET /integrations/catalog` returns `liveCapabilities`, `liveReadCapabilities` and `preparedCapabilities` separately. Credentials are encrypted server-side; OAuth uses one-time hashed state and PKCE; webhooks are authenticated, rate-limited and deduplicated; external writes require an independently approved action and are dispatched by a separate worker. The worker is disabled by default. The exact capability matrix, provider app setup fields, callback URIs, webhook setup and known operation gaps are maintained in [`INTEGRATIONS_BACKEND_READINESS.md`](INTEGRATIONS_BACKEND_READINESS.md).

Supported live operations include Telegram/WhatsApp text notifications, Facebook Page text publishing, Instagram image publication by public HTTPS URL, Meta Page Insights, Google Business Profile posts and reads, Drive text/metadata file creation, Gmail plain-text sending, Calendar event create/read, Sheets append/read, Search Console queries, YouTube channel reads, Bluesky text posts, WordPress posts, signed webhooks, changedetection watches, Node-RED HTTP-in triggers, Umami stats and Ollama model queries. Each operation remains subject to provider-side scopes, eligibility, review and quotas. Inbound webhook payloads are currently stored securely as receipts; they are not yet fanned into Agent workflows.

### Events

Use server-sent events for Agent runs, notifications, integrations, jobs, monitoring, social collection, messaging and automation status initially; WebSockets are not required until a clear bidirectional use case appears. All named events carry a stable envelope and may add fields without breaking clients. Event envelope:

```json
{
  "id": "evt_...",
  "type": "run.updated",
  "occurredAt": "2026-12-17T00:00:00Z",
  "workspaceId": "ws_...",
  "data": {}
}
```

The UI should tolerate unknown future event fields and unknown event types (ignore unknown types but retain telemetry for diagnostics). Use authenticated HttpOnly-cookie sessions for EventSource. Never place bearer tokens in an SSE query string. Event IDs must support replay via the browser's `Last-Event-ID` behavior; avoid making the UI maintain its own replay cursor unless the backend contract explicitly requires it.

## 4. Domain routes already represented in BrandUpServices

| Service | First-party API route family | Intended backend responsibility |
|---|---|---|
| Session / profile | `/session`, `/profile` | Authentication, profile, password and session lifecycle |
| Workspaces | `/workspaces` | Workspace membership, switching and role enforcement |
| Business / locations | `/business/profile`, `/business/locations` | Business identity, branch metadata, location ownership and geospatial references |
| Team | `/team/members`, `/team/invitations` | Invitations, role changes, membership lifecycle and authorization |
| Billing | `/billing/plans`, `/billing/subscription`, `/billing/usage`, `/billing/invoices` | Entitlements, subscription metadata, spend/usage and invoice references; payment secrets stay with payment provider/backend |
| Global search | `/search` | Permission-filtered cross-domain search over indexed BrandUp records |
| Background jobs | `/jobs` | Shared async job status, cancellation and event stream for long-running workflows |
| Agent | `/agent/runs`, `/agent/approvals`, `/agent/conversations`, `/agent/memory` | Agent tasks, approvals, traces and durable context |
| Agent runtime / tools | `/agent-runtime`, `/agent-tools` | Runtime health/capabilities, tool registry, policy configuration and controlled tool tests |
| Observability | `/observability/traces`, `/observability/scores`, `/observability/datasets` | Langfuse-backed trace metadata, evaluation scores and datasets |
| Notifications | `/notifications`, `/notification-preferences` | Unread state, delivery preferences, SSE events |
| Integrations | `/integrations` | OAuth handshakes, token vault, provider status and delivery history |
| AI providers | `/ai/providers` | Model profiles, routing and protected credential management |
| Maps | `/maps`, `/competitors` | Place search, geocoding, features, competitors and observations |
| Monitoring | `/monitoring/watches` | Website monitors and change histories |
| Social | `/social/sources`, `/social/observations` | Authorized social source collection and normalized media references |
| Messaging | `/inbox/threads` | Threads, draft replies, approval and controlled send |
| Automation | `/automation/schedules` | Recurring jobs and schedules |
| Documents | `/documents`, `/files` | Asynchronous generation and signed artifact download |
| Reports | `/reports` | Report generation, export jobs and metadata |
| Evaluations | `/agent-evaluations` | Feedback, test datasets and reviewed harness proposals |
| Audit | `/audit-events` | Append-only record of important user/agent/integration actions |

## 5. Credential handling

- Use secure, HttpOnly, SameSite cookies for browser sessions where the deployment permits; rotate sessions after authentication and privilege changes.
- Protect cookie-authenticated mutations with CSRF tokens and strict origin checks.
- Store provider API keys, OAuth refresh tokens, Telegram bot tokens, database URLs, model gateway master keys and collector credentials in a server-side secret manager or encrypted secret store.
- The browser may submit a secret once to a dedicated write-only credential endpoint over HTTPS, but it must clear the field immediately and must never store the secret in local/session storage, IndexedDB, logs, traces, analytics, URLs, or error reports.
- LiteLLM's master key is a server administration credential. If user-scoped virtual keys are needed, issue constrained keys through the backend and apply user/team/model/budget limits; do not expose the proxy master key. See [LiteLLM Virtual Keys](https://docs.litellm.ai/docs/proxy/virtual_keys).
- Never trust workspace IDs, owner IDs, roles, prices, quotas or approval state supplied by the browser. Re-check authorization on every request.

## 6. Tool adapter strategy

The browser knows BrandUp domain concepts only. Backend adapters translate those concepts into vendor-specific tool calls. Keep provider-specific request/response objects out of persisted product records and out of the UI.

- `AgentRuntimePort`: one selected primary implementation (OpenWorker or LangGraph), with a shared run/approval/event contract.
- `ModelGatewayPort`: LiteLLM behind BrandUp API; the frontend sends a task/model profile ID, not raw provider credentials.
- `ObservabilityPort`: Langfuse trace IDs and safe summaries, not secrets or raw private prompts by default.
- `CollectorPort`: changedetection.io, Instaloader, yt-dlp and Playwright workers; each job returns normalized observations, source timestamps, permission status and evidence references.
- `MapDataPort`: Nominatim, Overpass, PostGIS, Martin and PMTiles; frontend receives normalized GeoJSON/features and map-source metadata.
- `MessagingPort`: grammY/Telegram, official WhatsApp Cloud API or an Evolution API provider adapter; the UI sees connection status and delivery records only.
- `DocumentPort`: asynchronous PPTX/PDF/CSV jobs; the UI sees job status, progress, file metadata and signed download URLs.
- `BusinessPort` / `TeamPort` / `BillingPort`: workspace-scoped business profile, branches, invitations/roles and entitlement/usage data. Authorization must be resolved from the authenticated server session, not client-supplied role flags.
- `JobPort`: normalized job lifecycle for work that does not map naturally to an Agent conversation (site scans, media analysis, exports and scheduled runs).

## 7. Production reliability requirements

- Enforce per-user, per-workspace and per-provider concurrency and request quotas.
- Use background queues for agent runs, browser collection, scheduled monitoring and document rendering.
- Persist job state and idempotency results so worker restarts do not duplicate externally visible actions.
- Require a real user approval for external messages, publishing, data deletion and high-impact changes. If a tool outcome is unknown, reconcile it before retrying.
- Apply egress allowlists and SSRF controls to custom provider endpoints, URL fetchers, website monitors and webhook destinations. Reject loopback/private/link-local/cloud metadata targets unless a trusted self-hosted configuration explicitly permits them; re-check DNS to reduce rebinding risk.
- Validate and scan user-uploaded files; limit size, type, render time, decompression ratio and memory use.
- Keep audit events append-only and correlate API request ID, Agent run ID, integration event ID and background job ID.
- Add OpenAPI versioning, generated TypeScript types, contract tests and migration compatibility checks before enabling real services.

## 8. Versioning and compatibility

- Version first-party routes under `/api/v1` when the backend is introduced. Keep a compatibility window for additive changes; breaking response or event-envelope changes require a new version or explicit migration.
- Pin each external tool/library to a tested release or commit. Do not bind the UI to upstream payload formats. The adapter owns translation to BrandUp domain contracts.
- Keep one primary orchestration implementation at a time. OpenWorker and LangGraph can share `AgentRuntimePort`, but do not run both orchestration loops for the same request.
- Expose capabilities (`/agent-runtime/capabilities`) rather than hard-coding feature assumptions into the UI. This lets the app hide/disable unsupported tools safely.
- Every background job should return `{ id, type, status, createdAt, updatedAt, progress?, resultRef?, errorCode? }`; use cursor pagination and SSE events for updates.
- Add a contract test for every adapter against a pinned upstream version and a normalized fixture. Include restart/replay and duplicate webhook tests for integrations.

## 7. Backend foundation implementation status

The initial backend scaffold is in `backend/`. It currently exposes liveness, readiness and API metadata, plus a protected tool-catalog boundary that fails closed until a real identity/session adapter is configured. Tool catalog listing uses the standard `{ items, nextCursor }` envelope expected by `BrandUpServices`. The initial tool registry is intentionally in-memory and empty; it is a development seam, not durable production state.

The backend has typed domain contracts, ports for identity, secrets, jobs and tool execution, a provider-neutral tool definition, configuration validation, request correlation and local PostgreSQL/PostGIS + Redis development dependencies. No provider, agent runtime, production database, real authentication, or external action is enabled. See `docs/architecture/BACKEND_FOUNDATION.md` for the production gates and `docs/architecture/AI_DEVELOPER_GUIDE.md` for the required change protocol.
