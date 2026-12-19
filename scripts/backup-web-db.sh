#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ENV_FILE="$ROOT/deploy/web/.env"
DEST_DIR="${1:-}"
RECIPIENT="${BRANDUP_BACKUP_AGE_RECIPIENT:-}"

[[ -f "$ENV_FILE" ]] || { echo "Missing deploy/web/.env." >&2; exit 1; }
[[ -n "$DEST_DIR" ]] || { echo "Usage: scripts/backup-web-db.sh /secure/off-host-staging-directory" >&2; exit 1; }
[[ -n "$RECIPIENT" ]] || { echo "Set BRANDUP_BACKUP_AGE_RECIPIENT to an age public recipient (age1...)." >&2; exit 1; }
command -v age >/dev/null 2>&1 || { echo "age is required on the backup host." >&2; exit 1; }
command -v docker >/dev/null 2>&1 && docker compose version >/dev/null 2>&1 || { echo "Docker Compose v2 is required." >&2; exit 1; }

mkdir -p "$DEST_DIR"
chmod 700 "$DEST_DIR"
STAMP="$(date -u +%Y%m%dT%H%M%SZ)"
FINAL="$DEST_DIR/brandup-postgres-$STAMP.dump.age"
PARTIAL="$FINAL.partial.$$"
cleanup() { rm -f "$PARTIAL"; }
trap cleanup EXIT

cd "$ROOT/deploy/web"
# pg_dump emits PostgreSQL's custom archive format. Encryption is streamed so
# the unencrypted dump is never written to the host filesystem.
docker compose --env-file .env -f compose.yaml exec -T postgres \
  pg_dump --no-owner --no-acl -U brandup -d brandup -Fc \
  | age -r "$RECIPIENT" -o "$PARTIAL"
[[ -s "$PARTIAL" ]] || { echo "Encrypted backup is unexpectedly empty." >&2; exit 1; }
chmod 600 "$PARTIAL"
mv "$PARTIAL" "$FINAL"
if command -v sha256sum >/dev/null 2>&1; then
  (cd "$DEST_DIR" && sha256sum "$(basename "$FINAL")" > "$(basename "$FINAL").sha256")
else
  shasum -a 256 "$FINAL" > "$FINAL.sha256"
fi
chmod 600 "$FINAL" "$FINAL.sha256"
echo "Encrypted PostgreSQL backup created: $FINAL"
echo "Copy the encrypted archive and checksum to storage outside this server. Keep the age identity and BRANDUP_SECRET_KEY in separate secure escrow."
