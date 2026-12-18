#!/bin/bash
# Production build: Tiny (pinned in TINY_VERSION) + the content submodule.
# Output: template/dist
set -euo pipefail

cd "$(dirname "$0")/.."
ROOT="$PWD"

if [[ ! -f content/site/config.md ]]; then
  echo "✗ content/site/config.md is missing — run: git submodule update --init content" >&2
  exit 1
fi

bash scripts/fetch-tiny.sh

cd template
pnpm install --frozen-lockfile
CONTENT_DIR="$ROOT/content" SITE_URL="${SITE_URL:-https://amitkul.in}" pnpm build
