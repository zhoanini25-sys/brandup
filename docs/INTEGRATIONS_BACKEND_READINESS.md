# BrandUp — third-party integration backend readiness

**Release:** Iteration 12 (integration deep bug-hunt and hardening)  
**Scope:** backend integration preparation, credential lifecycle, provider adapters, OAuth, webhooks, approvals, delivery and public-data sources.  
**Important:** this report distinguishes code that is implemented from provider features that still need app review, permissions, account setup, additional implementation or a live credential test. No real provider account was available during this pass.

## Executive result

BrandUp now has a first-party integration control plane rather than UI-only connector cards. The backend provides:

- A server-owned provider catalogue with separate live-write, live-read and prepared-only capability declarations.
- Workspace-scoped connection records, credential rotation/revocation and encrypted credentials.
- Google authorization-code OAuth with PKCE and Meta authorization-code OAuth with one-time hashed state, state expiry, workspace/user revalidation and encrypted token persistence.
- Google access-token refresh, Meta long-lived-token exchange, provider scope checks and connection health tests.
- Authenticated Telegram webhook registration, Meta/WhatsApp webhook verification, Telegram and Meta-style signature verification, body limits, ingress rate limiting, encrypted event receipts and duplicate suppression.
- A human approval boundary for external writes, payload validation, HMAC binding, idempotency keys and a durable delivery outbox.
- A separately enabled delivery worker with leases, attempt history, bounded provider response handling, conservative retry rules and dead-letter handling for ambiguous outcomes.
- Read-only query adapters kept separate from write operations.
- Bounded public data-source adapters that do not need customer OAuth or API keys.
- Immutable approval binding for both workspace/account configuration and non-secret credential-derived destination identity; a changed endpoint/account invalidates an old approval, including after credentials are rotated and the connection is re-tested.
- Redaction of Telegram bot tokens embedded in request paths and sensitive OAuth query values from HTTPX request logs.
- Provider-level Telegram success validation (`ok: true` and a returned message ID), not merely HTTP 200 status validation.
- Signed outbound webhooks require a 32-character minimum secret and an explicit allowlist of event types before approval can be requested.

The code is prepared for the operations listed below, but is **not “every feature of every provider” complete**, and it has not been verified against live customer credentials. Provider-side app configuration, consent, access grants, app reviews, quotas and real-account smoke tests remain mandatory.

## Architecture and safety model

```text
BrandUp UI / API client
        |
        v
FastAPI integration routes
        |
        +-- workspace authorization + capability checks
        +-- provider catalogue + input schemas
        +-- OAuth state / PKCE lifecycle
        +-- encrypted AES-GCM credential vault
        +-- webhook verification + encrypted inbox
        +-- approval records + HMAC payload binding
        +-- read-only provider query gateway
        |
        v
Durable delivery outbox (database)
        |
        v
Dedicated integration worker (separate process)
        |
        v
Provider-specific HTTP adapters
```

External writes are not executed by an HTTP request handler. A user first creates an approval request; a different workspace member must approve it; the exact payload is checked against its HMAC binding; then the approved action is queued with an idempotency key. The dedicated worker performs the external write.

The worker retries explicit provider `429` rate-limit responses with bounded backoff. It does **not** blindly replay a write after a timeout, provider `5xx`, or crashed/expired sending lease, because the provider may already have accepted the action. Such cases go to a dead-letter state and require operator reconciliation. This favors avoiding duplicate public posts/messages over pretending an uncertain write definitely failed.

Credentials and action payloads are stored in the encrypted workspace secret vault; tokens are not returned by connection-list or connection-test responses. The app's stable `BRANDUP_SECRET_KEY` is part of the encryption key derivation. Replacing it without a controlled re-encryption migration makes existing encrypted credentials unreadable; production needs a versioned KMS/key-rotation design.

## Capability matrix

“Live” means a concrete backend adapter and request validation exist in this release. It does not mean a real provider account has been exercised. “Prepared” means represented in the provider contract or infrastructure, but not enabled as a live capability.

| Provider | Implemented backend operations | Prepared / not implemented yet |
|---|---|---|
| Telegram | Bot token test, outbound text `sendMessage` with Bot API-level success verification, webhook registration, authenticated inbound update receipt and Telegram `update_id` deduplication | `document.send` is explicitly not live; callback-query events are received/stored but are not yet translated into approval decisions; no automatic chat-discovery/linking flow |
| WhatsApp Business | Shared Meta OAuth/manual credential setup, explicit phone-number ID configuration, connection test, bounded outbound text message, E.164 recipient validation plus a mandatory non-empty per-connection recipient allowlist, webhook verification/signature and receipt deduplication | This is not yet Meta Embedded Signup; phone-number onboarding remains a provider-side/manual setup step. Template messages, media, interactive messages and inbound-message business processing are not implemented. Free-form text is subject to WhatsApp conversation-window rules; approved templates are not implemented |
| Meta Business / Facebook Pages | Meta OAuth, account/Page discovery, encrypted Page-token storage, selected Page text publishing, bounded Page Insights query, webhook verification and event receipt | Comments, inbox/DM automation, media/video publishing, ad management and webhook event-to-workflow processing are not implemented |
| Instagram professional account | Linked professional-account discovery and single-image publication using a publicly reachable HTTPS image URL | Video, carousel, Stories, Reels, scheduling, comments/DMs and media upload/storage pipeline are not implemented |
| Google Business Profile | OAuth, accessible-account test, account/location/review reads, standard local-post creation | Replies to reviews, media upload, performance insights, location mutation and other Business Profile methods are not implemented; enable the required Business Profile APIs in Google Cloud and obtain API access/eligibility separately |
| Google Drive | File listing/query and creation of empty metadata files or bounded UTF-8 text/JSON/XML/NDJSON content | Binary uploads, file downloads/content reads, resumable uploads, permissions/sharing management and export conversion are not implemented |
| Gmail | Explicitly approved plain-text email send | Inbox reading, labels, drafts, attachments, threading, inbound push notifications and bulk campaign sending are not implemented |
| Google Calendar | Event listing and event creation with validated date/time edges | Calendar mutation/deletion, attendee workflows, free/busy, reminders and push notification sync are not implemented |
| Google Sheets | Read a bounded A1 range and append bounded rows | Spreadsheet creation, tab management, formatting, formulas/metadata and batch update orchestration are not implemented |
| Google Search Console | Bounded search analytics query for an authorized property | Site verification, URL inspection, sitemaps mutation and Search Console notifications are not implemented |
| YouTube Data API | Read authorized channel metadata/statistics | Video upload, comments, analytics, playlists and channel mutation are not implemented |
| Bluesky | Authenticated text post creation via app password | Media, rich facets, moderation, feeds and public monitoring are not implemented |
| WordPress | Connection test, create draft and publish post via REST API/application password | Media library upload, taxonomy, page editing, revisions, scheduled posts and plugin-specific operations are not implemented |
| Generic Webhooks | HTTPS destination test, signed outbound event delivery, a mandatory signing secret (minimum 32 characters), explicit event-type allowlist, inbound HMAC verification and encrypted event receipt | Event transformation/routing, retry orchestration for inbound processing and consumer-specific schemas are not implemented |
| changedetection.io | Connection test, list watches and create a watch | Change-event processing into Agent workflows and managed monitor lifecycle are not implemented |
| Node-RED | Connection test, list flows and trigger one explicitly configured HTTP-in path | General flow CRUD, arbitrary flow/node execution, editor access and event processing are not implemented |
| Umami | Connection test and bounded analytics statistics read | Website management, event ingestion, goal/funnel APIs and automated dashboards are not implemented |
| Ollama | Connection test, model list and bounded non-streaming generation | Streaming, tool calling, model installation/deletion, distributed scheduling and GPU/resource management are not implemented |
| OpenStreetMap / Overpass | Bounded public nearby-place search with source attribution | Hosted tile serving, persistent GIS indexing and high-volume production geocoding infrastructure are not implemented |
| Open Food Facts | Public product lookup/search | Authenticated contribution/editing and large-scale local caching are not implemented |
| World Bank | Public macroeconomic indicator lookup | Dataset-wide ingestion, scheduled historical warehouse and regional downscaling are not implemented |
| GDELT | Public news search/monitoring signals | Durable continuous monitoring, source verification and event-to-agent processing are not implemented |
| Wikimedia Commons | Public media search with attribution/licensing metadata | Media download/proxy/storage, asset selection and automated licence clearance are not implemented |
| RSS / Atom | Existing curated, bounded server-side feed preview | General user-defined feed onboarding and durable scheduled polling are not implemented in this integration slice |

The authoritative `GET /api/v1/integrations/catalog` response reports `liveCapabilities`, `liveReadCapabilities` and `preparedCapabilities` separately. Consumers must not treat `preparedCapabilities` as executable. Google Sheets uses the Sheets API `RAW` input mode so generated strings such as `=IMPORTXML(...)` are stored as literal text rather than executed as formulas. This is a deliberate safety choice: callers that need numeric/date/formula typing must use an explicitly designed and separately approved operation rather than changing the default to `USER_ENTERED`.

## Iteration 12 — adversarial integration bug-hunt fixes

This pass reviewed the actual provider adapters, OAuth/webhook lifecycle, approval/outbox boundary and log/secret handling. It fixed the following issues and added regression tests:

1. **Meta Page Insights metric compatibility:** replaced retired default metrics with `page_total_media_view_unique` and `page_post_engagements`; the API rejects the known retired metric. Meta's current Page Insights documentation says the endpoint is for New Page Experience, requires Pages with at least 100 likes, most metrics update about every 24 hours and only two years of history is available. This means a valid token alone does not guarantee data will be returned.
2. **WhatsApp recipient safety:** an empty allowlist no longer means “allow every number.” Sending is rejected unless at least one recipient is explicitly allowlisted; the gateway repeats the check even if a route validation is bypassed.
3. **Google Sheets formula injection:** append now uses `valueInputOption=RAW`; untrusted strings beginning with `=` remain literal text.
4. **Telegram webhook rotation:** rotating a Telegram secret now updates the remote `setWebhook` registration, stores a short transition window for the previous secret and keeps the old token if a definite provider rejection occurs. A network-ambiguous result retains a bounded longer overlap for recovery.
5. **Telegram send acknowledgements:** HTTP 200 with Bot API `{ok:false}` is now a failed send, not a successful outbox delivery. A successful send also requires a message ID.
6. **Approval destination integrity:** the approval HMAC now binds a non-secret identity for credential-derived endpoints (for example, a WordPress site or generic webhook URL) as well as the action, workspace, account and configuration. Enqueue and worker dispatch recheck that identity. Routine OAuth access-token refreshes do not invalidate approvals; endpoint/account changes do. Previous Iteration 11 envelopes remain compatible.
7. **Generic webhook hardening:** outbound webhook connections now require a signing secret of at least 32 characters and an explicit allowlist of 1–50 event types. Payloads cannot choose their own event ID or timestamp; the delivery system supplies stable values. Every outbound event is HMAC-SHA256 signed.
8. **Log secret redaction:** HTTPX INFO request lines redact Telegram bot tokens embedded in URL paths and values of query parameters, including OAuth exchange secrets/codes. Sanitizing exception messages alone was insufficient because HTTPX logs URLs.
9. **Audit cleanliness:** removed a duplicate connection-credential-rotation audit record.

### Iteration 12 verification

- Integration-focused backend tests: **35 passed**.
- Full backend test suite: **142 passed**.
- Frontend structural checks and tests: **68 passed**.
- Static build: passed; 10 required deployment output paths verified.
- Python source compilation and Node runner/server syntax checks: passed.
- No new database migration was required. The existing migration suite remains part of the passing backend tests.

These are mocked contract/regression tests. They do **not** establish successful access to a live Meta, Google, Telegram, WhatsApp or self-hosted account. Actual OAuth consent, provider app review, API enablement, webhooks over public HTTPS, quotas, account eligibility and end-to-end deliveries still require provider-side setup and real-account rehearsal.

## Provider app setup fields — fill these only after creating the provider apps

### Global runtime configuration

Template: `backend/.env.integrations.example`.

| Variable | Purpose |
|---|---|
| `BRANDUP_PUBLIC_BASE_URL` | Exact public HTTPS origin used to generate OAuth callback and webhook URLs; no path/query/fragment |
| `BRANDUP_GOOGLE_OAUTH_CLIENT_ID` | Google OAuth client ID |
| `BRANDUP_GOOGLE_OAUTH_CLIENT_SECRET` | Google OAuth client secret; server-side only |
| `BRANDUP_META_OAUTH_CLIENT_ID` | Meta developer App ID |
| `BRANDUP_META_OAUTH_CLIENT_SECRET` | Meta developer App Secret; server-side only |
| `BRANDUP_META_GRAPH_API_VERSION` | Versioned Graph API base; defaults to `v27.0` (checked against Meta's official versioning documentation on 18 December 2026) and is format-validated |
| `BRANDUP_INTEGRATIONS_HTTP_TIMEOUT_SECONDS` | Bounded external HTTP timeout |
| `BRANDUP_OAUTH_STATE_TTL_SECONDS` | OAuth state lifetime (120–1800 seconds) |
| `BRANDUP_PUBLIC_SOURCE_RATE_LIMIT` / `...WINDOW_SECONDS` | Workspace public-data query budget |
| `BRANDUP_INTEGRATIONS_DELIVERY_ENABLED` | Separate worker kill switch; keep `false` until setup and rehearsal are complete |

Keep the existing `BRANDUP_SECRET_KEY`, database, Redis, CORS and trusted-host settings stable and secure. Do not place any provider credentials in frontend configuration, HTML, localStorage, source control or screenshots.

### OAuth callback URLs to register

Use the same public HTTPS origin and API prefix configured in the runtime:

- Google: `https://<your-domain>/api/v1/integrations/oauth/google/callback`
- Meta: `https://<your-domain>/api/v1/integrations/oauth/meta/callback`

BrandUp requests provider-specific scopes from the server catalogue and verifies Google's granted scopes before creating the connection. Google uses PKCE; Meta uses its authorization-code exchange with app-secret authentication and state validation. Provider consent screens, test-user lists, publishing eligibility and app-review requirements remain provider-side responsibilities.

### Manual connection values

- Telegram: bot token; optional/default `chat_id`; `bot_username` is optional metadata.
- WhatsApp: access token and Meta App Secret; `phone_number_id`; optional business account ID and recipient allowlist. Use Meta OAuth where possible.
- WordPress: HTTPS site URL, username and an application password (not the account's normal password).
- Bluesky: handle/DID identifier and an app password.
- changedetection.io: HTTPS base URL and API key.
- Node-RED: HTTPS base URL; optional bearer token; a fixed HTTP-in `trigger_path` configured on the Node-RED side.
- Umami: HTTPS base URL, service username/password and website ID.
- Ollama: explicitly trusted local/private base URL, allowed only in development/test by default; production needs a deliberate private-network deployment and egress policy.
- Generic webhooks: HTTPS destination URL and optional HMAC signing secret.

Google and Meta connections use the OAuth app credentials above. After OAuth, run the connection test. For Meta, then select an authorized Page and/or linked Instagram professional account from the returned account metadata. For WhatsApp, supply the provider's phone-number ID and perform the phone connection test.

## Webhook setup

Webhook URLs are generated per connection and contain an opaque random identifier. They are not guessed or shared across workspaces.

- Telegram: after a bot connection is tested, call the Telegram webhook-registration endpoint. BrandUp invokes Bot API `setWebhook` and sets a secret token; the inbound endpoint checks `X-Telegram-Bot-Api-Secret-Token`.
- Meta / WhatsApp: rotate the per-connection verification secret, register the returned webhook URL and one-time verification token in the Meta developer console, subscribe only to the fields needed, and verify the app-secret HMAC (`X-Hub-Signature-256`, `sha256=<hex>`).
- Generic webhooks: inbound payloads must include `X-BrandUp-Signature-256: sha256=<hex HMAC-SHA256 of the exact raw body>` using the one-time per-connection webhook verification token returned by BrandUp. The optional `signing_secret` credential is used separately for outbound webhook signatures.

Inbound webhook payloads are bounded, rate-limited, authenticated, deduplicated and encrypted at rest. In this release, receipt is not the same as business processing: the event inbox does not yet fan events into Agent workflows or act on Telegram callback buttons/WhatsApp inbound messages.

## Backend API surface

All routes are under `/api/v1/integrations` and require a valid BrandUp session and workspace scope where appropriate:

- `GET /catalog`, `GET /connections`
- `POST /connections/{provider_id}` for manual credential setup
- `PUT /connections/{id}/credentials`, `PATCH /connections/{id}/config`, `POST /connections/{id}/test`, `DELETE /connections/{id}`
- `POST /oauth/{provider_id}/start`, provider OAuth callback routes
- `POST /connections/{id}/webhook/rotate`, `POST /connections/{id}/webhook/register` for Telegram
- `POST /connections/{id}/approvals`, `GET /approvals`, `POST /approvals/{id}/decision`, `POST /approvals/{id}/enqueue`
- `GET /deliveries`, `GET /deliveries/{id}/attempts`
- `POST /connections/{id}/query` for supported read/query capabilities
- `GET /public/{provider_id}/search` for bounded public sources
- `GET /webhook-events` for receipt metadata (payload contents remain encrypted and are not exposed)

Mutating API requests require the normal BrandUp CSRF/origin protections. Provider external writes require independent reviewer approval; approval is not bypassed by a provider adapter.

## Database and worker

Migrations `20261218_0008` and `20261218_0009` add the connection/OAuth/approval/outbox/webhook/attempt tables. Apply the normal Alembic migration chain before starting the API.

The integration delivery worker is intentionally separate from the web process. Keep `BRANDUP_INTEGRATIONS_DELIVERY_ENABLED=false` during app setup. Once an actual provider is configured, tested, webhook-rehearsed and approval-tested, enable it in the worker's environment and start:

```bash
cd backend
python -m app.worker
```

The demo runner does not start this worker automatically. Do not expose the worker publicly. Run one controlled worker process initially; PostgreSQL row-lock/`SKIP LOCKED` behavior and multi-worker contention still need a production PostgreSQL integration test before scaling horizontally.

## Verification performed in Iteration 11

- Backend pytest: **131 passed** (including the original backend suite and the integration-control-plane regressions).
- Frontend Node tests: **68 passed**.
- Frontend structural check: passed.
- Static deployment build: passed; 10 critical output paths verified.
- Python application/migration compilation: passed.
- Demo launcher/static-server Node syntax checks: passed.
- The tests use mocked provider HTTP transports and SQLite fixtures; they do not prove live Meta/Google/Telegram/WhatsApp access, actual message delivery, real quota behavior, provider app review, PostgreSQL concurrency or production deployment correctness.

## Known release limits and production gates

1. The first full local `npm run demo:start` boot still needs to be exercised on the actual presentation computer; this isolated environment did not have `aiosqlite` installed and could not fetch it from the network.
2. The full backend test suite currently uses SQLite test fixtures; PostgreSQL `FOR UPDATE SKIP LOCKED` concurrency is not yet verified under simultaneous worker processes.
3. The outbox stores durable jobs, but this release does not include a scheduler, delayed campaign planner, inbound webhook business processor, event outbox or operator UI for dead-letter reconciliation.
4. Meta long-lived token refresh is not automated; reconnect the Meta account when its authorization expires. Google refresh is automatic when a refresh token is present; an expired token without one requires reconnection.
5. Telegram callback buttons, Telegram document delivery, WhatsApp templates/media/inbound business handling, and all non-listed provider API methods remain outside the live adapter surface.
6. Google Drive binary artifacts, Gmail inbox/attachments, YouTube uploads, Instagram video/carousel/Stories/Reels, Facebook comments/DMs and review replies are not implemented.
7. Arbitrary self-hosted connector endpoints need a production egress firewall/private-network policy and DNS-rebinding/redirect-hardening review before exposure to untrusted tenants.
8. Provider-side access may require Meta App Review, Google OAuth verification/API enablement, Business Profile access registration, WhatsApp business verification/templates, user roles and production quotas. BrandUp cannot grant those permissions on the provider's behalf.
9. The application secret currently anchors AES-GCM credential encryption; production needs versioned key custody and a tested credential re-encryption/rotation plan.
10. This work is not an independent penetration test or production security certification. The configured Meta Graph API version `v27.0` was checked against Meta's official versioning documentation: https://developers.facebook.com/docs/graph-api/guides/versioning .

**Release disposition:** the backend is substantially prepared for the specific live operations enumerated above. It is a credential-free integration-ready release candidate, not a promise that every listed third party can be switched on with a single key, nor that every capability in the full product vision is already implemented.
