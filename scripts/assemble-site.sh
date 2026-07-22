#!/usr/bin/env bash
# assemble-site.sh — Aggregate welcome, goalgrid, and workshop builds into site-dist/
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
OUTPUT_DIR="$ROOT_DIR/site-dist"

echo "==> Assembling site in $OUTPUT_DIR"

# Start fresh
rm -rf "$OUTPUT_DIR"
mkdir -p "$OUTPUT_DIR"

# Welcome page (root)
echo "--> Copying welcome page..."
cp -r "$ROOT_DIR/apps/welcome/"* "$OUTPUT_DIR/"

# GoalGrid build
if [ -d "$ROOT_DIR/apps/goalgrid/dist" ]; then
  echo "--> Copying GoalGrid build..."
  mkdir -p "$OUTPUT_DIR/goalgrid"
  cp -r "$ROOT_DIR/apps/goalgrid/dist/"* "$OUTPUT_DIR/goalgrid/"
else
  echo "!! WARNING: goalgrid dist not found — skipping"
fi

# Workshop build (future)
if [ -d "$ROOT_DIR/apps/workshop/dist" ]; then
  echo "--> Copying workshop build..."
  mkdir -p "$OUTPUT_DIR/workshop"
  cp -r "$ROOT_DIR/apps/workshop/dist/"* "$OUTPUT_DIR/workshop/"
fi

# Write _redirects (no /pitch redirect; /pitch intentionally absent)
echo "--> Writing _redirects..."
cat > "$OUTPUT_DIR/_redirects" << 'REDIRECTS'
# Workshop SPA fallback
/workshop/* /workshop/index.html 200
REDIRECTS

echo "==> Site assembled successfully"
ls -la "$OUTPUT_DIR/"
