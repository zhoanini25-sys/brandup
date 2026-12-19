# BrandUp Web — production deployment target

This is the **derived Web release target** generated from the shared BrandUp source tree. It does not replace or fork the Foundation. The release model has three artifacts: the authoritative Shared Foundation, this derived Web release, and a separate Desktop release to be generated later from the same Foundation. Make shared application/domain changes in the Foundation, then rebuild the target.

## Topology

- Caddy terminates public HTTPS, serves the static `dist/` bundle, and proxies same-origin `/api/*` requests to FastAPI.
- FastAPI is never published on a host port. It trusts forwarded client information only from Caddy's fixed private address (`172.30.0.2`). The API and its data services are on a private Docker bridge, while the API retains outbound egress for explicitly configured external providers.
- PostgreSQL stores durable application data. Redis supplies shared rate limiting and bounded ephemeral counters.
- A one-shot migrator must finish successfully before the API starts.
- The delivery worker is opt-in through the Compose `integrations` profile and remains disabled by default.

## Requirements

A Linux host or VM with Docker Engine and Compose v2, a DNS name pointing to the host, inbound TCP 80/443 (and optionally UDP 443), outbound HTTPS for certificate issuance/provider APIs, and a backup destination outside this host. This is a single-host starting topology, not a high-availability deployment.

## First deployment

From repository root:

```sh
npm run deploy:build
./scripts/init-web-production.sh
./scripts/preflight-web-production.sh
cd deploy/web
docker compose --env-file .env -f compose.yaml up -d --build
```

The initializer generates unique 48-hex PostgreSQL and Redis passwords and a 64-hex master key. `.env` is written with mode `0600`; never commit it. If your host uses a different Docker bridge subnet, change both the static Caddy address/network subnet in `compose.yaml` and `--forwarded-allow-ips` together. Do not broaden proxy trust to `*`.

Create the first owner only after the migrator has succeeded:

```sh
docker compose --env-file .env -f compose.yaml exec api python -m app.cli create-owner --email owner@your-domain.tld --name "Workspace Owner" --workspace-name "Your Workspace"
```

The CLI prompts for the password without putting it in shell history. Registration is invitation/bootstrap-only; there is no public self-registration or email delivery in this version.

Check service state and readiness:

```sh
docker compose --env-file .env -f compose.yaml ps
docker compose --env-file .env -f compose.yaml logs --tail=200 api web migrator
curl -fsS https://YOUR_DOMAIN/api/v1/health/ready
```

Use your configured domain in the final command. A healthy HTTP response from readiness means database connectivity, current schema, Redis and session auth readiness checks passed. It does not certify provider credentials or every product workflow.

## Third-party delivery worker

Do not enable this during initial deployment. First configure provider application credentials, connect test accounts, verify webhook delivery and approval binding, and rehearse a harmless test action. Then set `BRANDUP_INTEGRATIONS_DELIVERY_ENABLED=true` in `.env` and start the opt-in worker:

```sh
docker compose --env-file .env -f compose.yaml --profile integrations up -d integrations-worker
```

The worker is not required for ordinary API startup. If the profile is omitted, no integration dispatch worker is launched.

## Backups and restore

The PostgreSQL volume is durable only on this host; it is not a backup. Use the supplied `scripts/backup-web-db.sh /secure/staging/path` with `BRANDUP_BACKUP_AGE_RECIPIENT` set to an age public recipient to stream an encrypted PostgreSQL custom-format dump without writing plaintext dumps to the host. Copy the encrypted archive and checksum to off-host storage. Restore only after a maintenance window using `BRANDUP_BACKUP_AGE_IDENTITY_FILE=/secure/identity.txt scripts/restore-web-db.sh /path/to/backup.dump.age`; the script requires the explicit word `RESTORE` and restores in one PostgreSQL transaction. Regularly rehearse restores into an isolated environment, and preserve the exact `BRANDUP_SECRET_KEY` separately from the database backup and age identity. That key derives encryption for provider credentials; losing or changing it without a re-encryption migration makes stored provider secrets unreadable. Do not store backups and the master key together in the same bucket/account.

Before upgrading: take and verify a database backup, deploy the new image, let the one-shot migrator complete, then allow API startup. Alembic migrations are not automatically reversible; restore from a tested backup if a release migration fails or corrupts data. Keep the previous image available for rollback, but do not blindly run an old application against a schema it does not understand.

## Single-host limitations and launch gates

This package makes the Web target deployable with a proper backend and database; it does not make the application automatically certified for production. Before real customer workloads, verify on the chosen host:

- real DNS/TLS, HTTP-to-HTTPS redirect, cookie behavior, login/logout/password-change, multi-user/tenant permission boundaries and all invitation flows;
- Google/Meta/Telegram/WhatsApp app review, OAuth redirect URIs, webhook signatures, token refresh/expiry, provider-specific rate limits and opt-in worker failure/retry behavior;
- off-host encrypted backups and restore drills using the provided age scripts, key escrow/rotation procedures, database disk capacity and alerting;
- browser E2E on supported desktop/mobile browsers, accessibility checks, real upload/export flows, load/concurrency tests and independent security review.

Public registration, email verification/reset delivery, MFA, multi-region failover, managed KMS integration, automated backup scheduling/restore orchestration and high-availability deployment are not included. The Web target should be treated as a **production-deployment candidate** until the above operational and live-account checks pass.
