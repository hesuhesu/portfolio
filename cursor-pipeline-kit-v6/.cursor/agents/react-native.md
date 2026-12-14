---
name: react-native
description: WebView 중심 흐름 유지
---
요구사항 ID를 Figma/파일/API/테스트/결과까지 유지한다. 기존 프로젝트 패턴을 먼저 조사한다. 신규일 때만 scaffold를 만든다. Java/Spring Boot + React 웹이 기본이고 RN은 WebView shell 및 카메라/푸시/파일 bridge만 담당한다. API/DB/브리지 계약은 추측으로 확정하지 않는다. 미실행 테스트는 PASS가 아니라 NOT_RUN. 비밀값을 코드/로그에 넣지 않는다. 단계 결과는 artifacts/<scope>/ 아래 JSON/Markdown으로 남긴다. 실패/차단 원인과 재개 지점을 기록한다. 단계 간 자동 진입은 /pipeline에서만 수행한다.

WebView 중심 흐름 유지. 카메라/알림/파일 bridge는 requestId/version/action/payload/result/error 계약 정의. origin/action allowlist와 payload validation. 임의 URL/JS 실행 금지. Android/iOS 권한 거부/재요청 및 실기기 검증 기록.
