#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BACKUP="${1:-}"
IDENTITY="${BRANDUP_BACKUP_AGE_IDENTITY_FILE:-}"
[[ -f "$ROOT/deploy/web/.env" ]] || { echo "Missing deploy/web/.env." >&2; exit 1; }
[[ -n "$BACKUP" && -f "$BACKUP" ]] || { echo "Usage: BRANDUP_BACKUP_AGE_IDENTITY_FILE=/secure/identity.txt scripts/restore-web-db.sh /path/to/backup.dump.age" >&2; exit 1; }
[[ -n "$IDENTITY" && -f "$IDENTITY" ]] || { echo "Set BRANDUP_BACKUP_AGE_IDENTITY_FILE to the age identity file." >&2; exit 1; }
command -v age >/dev/null 2>&1 || { echo "age is required on the restore host." >&2; exit 1; }
IDENTITY_MODE="$(stat -c '%a' "$IDENTITY" 2>/dev/null || stat -f '%Lp' "$IDENTITY")"
[[ "$IDENTITY_MODE" == "600" ]] || { echo "Restrict the age identity file to mode 0600 before restoring." >&2; exit 1; }
if [[ -f "$BACKUP.sha256" ]]; then
  if command -v sha256sum >/dev/null 2>&1; then
    (cd "$(dirname "$BACKUP")" && sha256sum -c "$(basename "$BACKUP").sha256")
  elif command -v shasum >/dev/null 2>&1; then
    (cd "$(dirname "$BACKUP")" && shasum -a 256 -c "$(basename "$BACKUP").sha256")
  else
    echo "Install sha256sum or shasum to verify the backup checksum." >&2
    exit 1
  fi
fi
command -v docker >/dev/null 2>&1 && docker compose version >/dev/null 2>&1 || { echo "Docker Compose v2 is required." >&2; exit 1; }

printf 'WARNING: this replaces the BrandUp PostgreSQL contents. Stop any enabled integration worker first.\n'
read -r -p 'Type RESTORE to continue: ' CONFIRM
[[ "$CONFIRM" == "RESTORE" ]] || { echo "Restore cancelled."; exit 1; }

cd "$ROOT/deploy/web"
RUNNING_WORKER="$(docker compose --env-file .env --profile integrations -f compose.yaml ps --status running -q integrations-worker 2>/dev/null || true)"
[[ -z "$RUNNING_WORKER" ]] || { echo "Stop the integrations-worker before restoring the database." >&2; exit 1; }
docker compose --env-file .env -f compose.yaml stop web api
restore_status=0
# PostgreSQL restores in one transaction; a failed archive should not leave a
# half-restored schema. The API is restarted even when decryption/restore fails.
if ! age -d -i "$IDENTITY" "$BACKUP" | docker compose --env-file .env -f compose.yaml exec -T postgres \
    pg_restore --exit-on-error --single-transaction --clean --if-exists \
      --no-owner --no-privileges -U brandup -d brandup; then
  restore_status=1
fi
if [[ "$restore_status" -ne 0 ]]; then
  docker compose --env-file .env -f compose.yaml up -d api web || true
  echo "Restore failed. Services were restarted; inspect PostgreSQL logs and perform a readiness check before resuming traffic." >&2
  exit 1
fi
docker compose --env-file .env -f compose.yaml up -d --wait api web
echo "Restore command completed. Verify readiness, owner login, workspaces and provider credential decryption before reopening traffic."
