#!/usr/bin/env bash
# assemble-site.sh — Aggregate welcome, pitch, and workshop builds into site-dist/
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

# Pitch build
if [ -d "$ROOT_DIR/apps/pitch/dist" ]; then
  echo "--> Copying pitch build..."
  mkdir -p "$OUTPUT_DIR/pitch"
  cp -r "$ROOT_DIR/apps/pitch/dist/"* "$OUTPUT_DIR/pitch/"
else
  echo "!! WARNING: pitch dist not found — skipping"
fi

# Workshop build (future)
if [ -d "$ROOT_DIR/apps/workshop/dist" ]; then
  echo "--> Copying workshop build..."
  mkdir -p "$OUTPUT_DIR/workshop"
  cp -r "$ROOT_DIR/apps/workshop/dist/"* "$OUTPUT_DIR/workshop/"
fi

# Write _redirects
echo "--> Writing _redirects..."
cat > "$OUTPUT_DIR/_redirects" << 'REDIRECTS'
/pitch /pitch/ 301
REDIRECTS

echo "==> Site assembled successfully"
ls -la "$OUTPUT_DIR/"
