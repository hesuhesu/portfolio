---
name: test-report
description: PASS/FAIL/BLOCKED/NOT_RUN 및 증거 경로를 기록
---
요구사항 ID를 Figma/파일/API/테스트/결과까지 유지한다. 기존 프로젝트 패턴을 먼저 조사한다. 신규일 때만 scaffold를 만든다. Java/Spring Boot + React 웹이 기본이고 RN은 WebView shell 및 카메라/푸시/파일 bridge만 담당한다. API/DB/브리지 계약은 추측으로 확정하지 않는다. 미실행 테스트는 PASS가 아니라 NOT_RUN. 비밀값을 코드/로그에 넣지 않는다. 단계 결과는 artifacts/<scope>/ 아래 JSON/Markdown으로 남긴다. 실패/차단 원인과 재개 지점을 기록한다. 단계 간 자동 진입은 /pipeline에서만 수행한다.

PASS/FAIL/BLOCKED/NOT_RUN 및 증거 경로를 기록. 요구사항과 시나리오 집계를 구분. PASS / 전체 비율은 검증 통과율로 표기. 미실행은 분모에서 제거하지 않는다.
