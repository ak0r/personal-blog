#!/bin/bash
# Local preview straight from the Obsidian vault, unpublished edits included.
#   BLOG_VAULT=/path/to/vault   (default: the vault on D:, as seen from WSL)
set -euo pipefail

cd "$(dirname "$0")/.."

VAULT="${BLOG_VAULT:-/mnt/d/my-data/notes/personal-blog-content}"

if [[ ! -f "$VAULT/site/config.md" ]]; then
  echo "✗ No site/config.md in $VAULT — set BLOG_VAULT to the vault folder" >&2
  exit 1
fi

bash scripts/fetch-tiny.sh

cd template
pnpm install --frozen-lockfile
CONTENT_DIR="$VAULT" SITE_URL="${SITE_URL:-http://localhost:4321}" pnpm dev --host "$@"
