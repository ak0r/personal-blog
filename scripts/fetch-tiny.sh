#!/bin/bash
# Puts the Tiny release named in TINY_VERSION into template/.
#   TINY_REF=v0.5.1            use another tag or branch for this run
#   TINY_SRC=~/devhome/tiny    copy a local Tiny checkout instead (unreleased work)
set -euo pipefail

cd "$(dirname "$0")/.."

TINY_REPO="${TINY_REPO:-https://github.com/thelocalhoststudio/tiny.git}"
TINY_REF="${TINY_REF:-$(tr -d '[:space:]' < TINY_VERSION)}"
DEST="template"
STAMP="$DEST/.tiny-ref"

if [[ -n "${TINY_SRC:-}" ]]; then
  echo "→ Copying Tiny from $TINY_SRC"
  mkdir -p "$DEST"
  rsync -a --delete \
    --exclude ".git" --exclude "node_modules" --exclude "dist" --exclude ".astro" \
    "$TINY_SRC/" "$DEST/"
  echo "local:$TINY_SRC" > "$STAMP"
elif [[ -f "$STAMP" && "$(cat "$STAMP")" == "$TINY_REF" && -f "$DEST/package.json" ]]; then
  echo "✓ Tiny $TINY_REF already in $DEST"
  exit 0
else
  echo "→ Fetching Tiny $TINY_REF"
  rm -rf "$DEST"
  git clone --quiet --depth 1 --branch "$TINY_REF" "$TINY_REPO" "$DEST"
  rm -rf "$DEST/.git"
  echo "$TINY_REF" > "$STAMP"
fi

echo "✓ Tiny $(cat "$STAMP") in $DEST"
