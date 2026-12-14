#!/usr/bin/env bash
# prod 서버 배포용 (VITE_URL_PATH=/ — .env.prod)
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")" && pwd)"
FRONTEND_DIR="$ROOT_DIR/../frontend"
STATIC_DIR="$ROOT_DIR/src/main/resources/static"
TEMPLATES_DIR="$ROOT_DIR/src/main/resources/templates"

cd "$FRONTEND_DIR"
npm run build:prod

cd dist
mkdir -p "$STATIC_DIR" "$TEMPLATES_DIR"
rm -rf "${STATIC_DIR:?}"/*
cp -r . "$STATIC_DIR/"
cp index.html "$TEMPLATES_DIR/index.html"
rm -f "$STATIC_DIR/index.html"

echo "OK: static=$(ls "$STATIC_DIR" | wc -l) items, templates/index.html"
