#!/bin/bash
set -e
DEPLOY_DIR=$1
JAR_NAME=$2
SERVICE_NAME=$3

mkdir -p "$DEPLOY_DIR"

if [ -f "$DEPLOY_DIR/$JAR_NAME" ]; then
  cp "$DEPLOY_DIR/$JAR_NAME" "$DEPLOY_DIR/${JAR_NAME}.bak"
fi

cp hanahearing_backend/target/${JAR_NAME} "$DEPLOY_DIR/$JAR_NAME"

sudo systemctl restart "$SERVICE_NAME"
echo "[$SERVICE_NAME] 배포 완료 -> $DEPLOY_DIR/$JAR_NAME"