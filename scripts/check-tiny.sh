#!/bin/bash
# Finds Tiny's latest release. If it is newer than TINY_VERSION, writes
# tag=<release> to $GITHUB_OUTPUT. Run by .github/workflows/update-tiny.yml.
set -euo pipefail

cd "$(dirname "$0")/.."

CURRENT="$(tr -d '[:space:]' < TINY_VERSION)"
LATEST="$(gh api repos/thelocalhoststudio/tiny/releases/latest --jq .tag_name)"

if [[ ! "$LATEST" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
  echo "::error::Unexpected release tag '$LATEST'"
  exit 1
fi

if [[ "$(printf '%s\n' "$CURRENT" "$LATEST" | sort -V | tail -n 1)" == "$CURRENT" ]]; then
  echo "Tiny $CURRENT is up to date (latest release: $LATEST)"
  exit 0
fi

echo "Tiny $LATEST is newer than $CURRENT"
echo "tag=$LATEST" >> "${GITHUB_OUTPUT:-/dev/stdout}"
