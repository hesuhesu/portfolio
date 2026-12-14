---
name: unit-test
description: 개별 업무 규칙/경계/권한/예외에 대한 의미 있는 테스트
---
요구사항 ID를 Figma/파일/API/테스트/결과까지 유지한다. 기존 프로젝트 패턴을 먼저 조사한다. 신규일 때만 scaffold를 만든다. Java/Spring Boot + React 웹이 기본이고 RN은 WebView shell 및 카메라/푸시/파일 bridge만 담당한다. API/DB/브리지 계약은 추측으로 확정하지 않는다. 미실행 테스트는 PASS가 아니라 NOT_RUN. 비밀값을 코드/로그에 넣지 않는다. 단계 결과는 artifacts/<scope>/ 아래 JSON/Markdown으로 남긴다. 실패/차단 원인과 재개 지점을 기록한다. 단계 간 자동 진입은 /pipeline에서만 수행한다.

개별 업무 규칙/경계/권한/예외에 대한 의미 있는 테스트. 기존 JUnit/Mockito/API/component 체계를 사용. 실제 명령, exit code, 실행 결과 기록. 실패 수정 후 관련 테스트 재실행.
