#!/bin/bash

LOCK_FILE="/tmp/server_alert.lock"

if [ -f "$LOCK_FILE" ]; then
  exit 0
fi

touch "$LOCK_FILE"
trap "rm -f $LOCK_FILE" EXIT

WEBHOOK_URL="https://mattermost.g9soft.com/hooks/z551qcfan7gsjruu6xkd7ge3or"

# ===== 기준값 =====
CPU_THRESHOLD=80
MEM_THRESHOLD=80
LOAD_THRESHOLD=3   # 너 서버 기준 (32코어)

# PostgreSQL 포트 검사 대상 (WAS·DB 분리 시 DB 서버 IP로 변경)
DB_PORT_HOST="127.0.0.1"

HOST="하나히어링"
DATE=$(date '+%Y-%m-%d %H:%M:%S')

ALERT_MSG=""

# =========================
# 1️⃣ CPU
# =========================
CPU=$(top -bn1 | grep "Cpu(s)" | sed "s/.*, *\([0-9.]*\)%* id.*/\1/" | awk '{print 100 - $1}')
CPU_INT=${CPU%.*}

if [ "$CPU_INT" -ge "$CPU_THRESHOLD" ]; then
  ALERT_MSG="${ALERT_MSG}🚨 CPU ${CPU}% 초과\n"
fi

# =========================
# 2️⃣ MEMORY
# =========================
MEM=$(free | awk '/Mem:/ {printf("%.0f"), $3/$2 * 100.0}')

if [ "$MEM" -ge "$MEM_THRESHOLD" ]; then
  ALERT_MSG="${ALERT_MSG}🚨 메모리 ${MEM}% 초과\n"
fi

# =========================
# 3️⃣ LOAD
# =========================
LOAD=$(uptime | awk -F'load average:' '{print $2}' | cut -d, -f1 | xargs)
LOAD_INT=${LOAD%.*}

if [ "$LOAD_INT" -ge "$LOAD_THRESHOLD" ]; then
  ALERT_MSG="${ALERT_MSG}🚨 Load ${LOAD} 초과\n"
fi

# =========================
# 4️⃣ Spring Boot WAS (hanahearing.jar)
# =========================
JAVA_WAS_PID=$(pgrep -f 'hanahearing\.jar')

if [ -z "$JAVA_WAS_PID" ]; then
  ALERT_MSG="${ALERT_MSG}🔥 Spring Boot(hanahearing.jar) 프로세스 없음\n"
fi

# =========================
# 5️⃣ PostgreSQL 포트 (5432)
# =========================
if ! timeout 2 bash -c "cat < /dev/null > /dev/tcp/${DB_PORT_HOST}/5432" 2>/dev/null; then
  ALERT_MSG="${ALERT_MSG}🔥 PostgreSQL ${DB_PORT_HOST}:5432 응답 없음\n"
fi

# =========================
# 6️⃣ HTTP 상태 체크 (503 감지)
# =========================
URL="https://anos.io"   # 프론트 .env.prod REACT_APP_SERVER_URL 기준

HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" "$URL")

if [ "$HTTP_CODE" -ge 500 ]; then
  ALERT_MSG="${ALERT_MSG}🔥 HTTP 오류 발생 (${HTTP_CODE})\n"
fi

# =========================
# 7️⃣ 알림 전송
# =========================
if [ ! -z "$ALERT_MSG" ]; then
  curl -s -X POST "$WEBHOOK_URL" \
    -H "Content-Type: application/json" \
    -d "{
      \"text\": \"🚨 [$HOST] 서버 이상 감지\n\n${ALERT_MSG}\n시간: ${DATE}\"
    }"
fi
