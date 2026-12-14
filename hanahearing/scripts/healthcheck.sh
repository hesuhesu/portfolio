#!/bin/bash
DEPLOY_DIR=$1
JAR_NAME=$2
SERVICE_NAME=$3
HEALTH_URL=$4
FRONT_URL=$5
MAX_RETRY=10
SLEEP_SEC=5

check() {
  local url=$1
  for i in $(seq 1 $MAX_RETRY); do
    code=$(curl -sk -o /dev/null -w "%{http_code}" "$url")
    if [ "$code" = "200" ]; then
      return 0
    fi
    echo "[$SERVICE_NAME] $url 대기중... ($i/$MAX_RETRY, code=$code)"
    sleep $SLEEP_SEC
  done
  echo "[$SERVICE_NAME] $url -> 실패 (마지막 code=$code)"
  return 1
}

check_static_assets() {
  local base_url=$1
  local html
  html=$(curl -sk "$base_url")

  if [ -z "$html" ]; then
    echo "[$SERVICE_NAME] index.html 응답이 비어있음"
    return 1
  fi

  local assets
  assets=$(echo "$html" | grep -oE '(src|href)="[^"]+\.(js|css)[^"]*"' | sed -E 's/^(src|href)="//;s/"$//')

  if [ -z "$assets" ]; then
    echo "[$SERVICE_NAME] index.html에서 js/css 리소스를 찾지 못함 (빌드 누락 의심)"
    return 1
  fi

  local fail=0
  while IFS= read -r asset; do
    local asset_url
    if [[ "$asset" =~ ^https?:// ]]; then
      asset_url="$asset"
    else
      local origin
      origin=$(echo "$base_url" | grep -oE '^https?://[^/]+')
      asset_url="${origin}${asset}"
    fi

    code=$(curl -sk -o /dev/null -w "%{http_code}" "$asset_url")
    if [ "$code" != "200" ]; then
      echo "[$SERVICE_NAME] 정적 리소스 로드 실패: $asset_url (code=$code)"
      fail=1
    fi
  done <<< "$assets"

  return $fail
}

rollback() {
  echo "[$SERVICE_NAME] 헬스체크 실패 -> 롤백 진행"
  if [ -f "$DEPLOY_DIR/${JAR_NAME}.bak" ]; then
    cp "$DEPLOY_DIR/${JAR_NAME}.bak" "$DEPLOY_DIR/$JAR_NAME"
    sudo systemctl restart "$SERVICE_NAME"
    sleep $SLEEP_SEC
    echo "[$SERVICE_NAME] 롤백 완료"
  else
    echo "[$SERVICE_NAME] 백업 jar 없음 -> 롤백 불가, 수동 조치 필요"
  fi
  exit 1
}

check "$HEALTH_URL" || rollback
check "$FRONT_URL" || rollback
check_static_assets "$FRONT_URL" || rollback

echo "[$SERVICE_NAME] 헬스체크 성공 (백엔드 + 프론트 정적 리소스 포함)"