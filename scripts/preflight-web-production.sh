#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ENV_FILE="$ROOT/deploy/web/.env"

[[ -f "$ENV_FILE" ]] || { echo "Missing deploy/web/.env. Run scripts/init-web-production.sh first." >&2; exit 1; }
command -v docker >/dev/null 2>&1 || { echo "Docker is required." >&2; exit 1; }
docker compose version >/dev/null 2>&1 || { echo "Docker Compose v2 is required." >&2; exit 1; }
[[ -d "$ROOT/dist" && -f "$ROOT/dist/index.html" ]] || { echo "Missing dist/. Run npm run deploy:build first." >&2; exit 1; }

get_value() { sed -n "s/^$1=//p" "$ENV_FILE" | tail -n 1; }
DOMAIN="$(get_value BRANDUP_DOMAIN)"
ACME_EMAIL="$(get_value ACME_EMAIL)"
DB_PASSWORD="$(get_value POSTGRES_PASSWORD)"
REDIS_PASSWORD="$(get_value REDIS_PASSWORD)"
MASTER_KEY="$(get_value BRANDUP_SECRET_KEY)"
[[ "$DOMAIN" =~ ^([A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$ ]] || { echo "BRANDUP_DOMAIN is not a valid FQDN." >&2; exit 1; }
[[ "$ACME_EMAIL" =~ ^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,63}$ ]] || { echo "ACME_EMAIL is not a valid notification email." >&2; exit 1; }
[[ "$DB_PASSWORD" =~ ^[a-f0-9]{48}$ ]] || { echo "POSTGRES_PASSWORD must be 48 lowercase hex characters from the initializer." >&2; exit 1; }
[[ "$REDIS_PASSWORD" =~ ^[a-f0-9]{48}$ ]] || { echo "REDIS_PASSWORD must be 48 lowercase hex characters from the initializer." >&2; exit 1; }
[[ "$MASTER_KEY" =~ ^[a-f0-9]{64}$ ]] || { echo "BRANDUP_SECRET_KEY must be 64 lowercase hex characters from the initializer." >&2; exit 1; }
[[ "$DB_PASSWORD" != "$REDIS_PASSWORD" && "$DB_PASSWORD" != "$MASTER_KEY" && "$REDIS_PASSWORD" != "$MASTER_KEY" ]] || { echo "Production secrets must all be unique." >&2; exit 1; }
if grep -Eq '^(BRANDUP_DOMAIN=brandup\.example\.com|ACME_EMAIL=operations@example\.com|.*REPLACE_|.*CHANGEME|.*CHANGE_ME|.*password123)' "$ENV_FILE"; then
  echo "A placeholder value remains in deploy/web/.env." >&2
  exit 1
fi
if [[ "$(stat -c '%a' "$ENV_FILE" 2>/dev/null || stat -f '%Lp' "$ENV_FILE")" != "600" ]]; then
  echo "Warning: restrict deploy/web/.env permissions to 600." >&2
fi
cd "$ROOT/deploy/web"
docker compose --env-file .env -f compose.yaml config --quiet
echo "Production preflight passed. Review DNS, firewall, backups and secret escrow before deployment."
