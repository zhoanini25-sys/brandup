#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TARGET="$ROOT/deploy/web/.env"

if [[ -e "$TARGET" ]]; then
  echo "Refusing to overwrite existing $TARGET" >&2
  exit 1
fi
if ! command -v openssl >/dev/null 2>&1; then
  echo "OpenSSL is required to generate production secrets." >&2
  exit 1
fi
read -r -p "Public DNS hostname for BrandUp (e.g. app.example.com): " DOMAIN
if [[ ! "$DOMAIN" =~ ^([A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,63}$ ]]; then
  echo "Enter a fully-qualified DNS hostname; localhost and example placeholders are not accepted." >&2
  exit 1
fi
DOMAIN="$(printf '%s' "$DOMAIN" | tr '[:upper:]' '[:lower:]')"
read -r -p "ACME certificate email [admin@$DOMAIN]: " ACME_EMAIL
ACME_EMAIL="${ACME_EMAIL:-admin@$DOMAIN}"
if [[ ! "$ACME_EMAIL" =~ ^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,63}$ ]]; then
  echo "Enter a valid ACME notification email address." >&2
  exit 1
fi
POSTGRES_PASSWORD="$(openssl rand -hex 24)"
REDIS_PASSWORD="$(openssl rand -hex 24)"
BRANDUP_SECRET_KEY="$(openssl rand -hex 32)"
cat > "$TARGET" <<ENV
BRANDUP_DOMAIN=$DOMAIN
ACME_EMAIL=$ACME_EMAIL
POSTGRES_PASSWORD=$POSTGRES_PASSWORD
REDIS_PASSWORD=$REDIS_PASSWORD
BRANDUP_SECRET_KEY=$BRANDUP_SECRET_KEY
BRANDUP_INTEGRATIONS_DELIVERY_ENABLED=false
BRANDUP_GOOGLE_OAUTH_CLIENT_ID=
BRANDUP_GOOGLE_OAUTH_CLIENT_SECRET=
BRANDUP_META_OAUTH_CLIENT_ID=
BRANDUP_META_OAUTH_CLIENT_SECRET=
BRANDUP_META_GRAPH_API_VERSION=v27.0
ENV
chmod 600 "$TARGET"
echo "Created $TARGET with unique random secrets and mode 0600."
echo "Back up the generated secrets securely. Losing BRANDUP_SECRET_KEY makes stored provider credentials undecryptable."
echo "Do not enable integration delivery until each provider connection and approval path has been rehearsed."
