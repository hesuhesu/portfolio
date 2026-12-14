---
name: regression-test
description: 실패 원인을 FE/BE/DB/bridge로 분류하고 최소 수정
---
요구사항 ID를 Figma/파일/API/테스트/결과까지 유지한다. 기존 프로젝트 패턴을 먼저 조사한다. 신규일 때만 scaffold를 만든다. Java/Spring Boot + React 웹이 기본이고 RN은 WebView shell 및 카메라/푸시/파일 bridge만 담당한다. API/DB/브리지 계약은 추측으로 확정하지 않는다. 미실행 테스트는 PASS가 아니라 NOT_RUN. 비밀값을 코드/로그에 넣지 않는다. 단계 결과는 artifacts/<scope>/ 아래 JSON/Markdown으로 남긴다. 실패/차단 원인과 재개 지점을 기록한다. 단계 간 자동 진입은 /pipeline에서만 수행한다.

실패 원인을 FE/BE/DB/bridge로 분류하고 최소 수정. 실패 시나리오 및 관련 회귀 재실행. 최대 3회 수정 후 차단 보고. 이전 단계 계약 변경 시 해당 단계 검증도 다시 수행.

## v6 — 승인된 Phase1 디자인의 회귀 검증
Phase3에서는 FE+BE 통합/E2E 검증을 유지하고 artifacts/<scope>/phase1/visual-baseline/manifest.json이 있으면 현재 대상과 node/route/fixture/viewport/browser·OS/코드 및 승인 기록을 확인해 시각 회귀를 추가한다. 개발 과정에서 승인된 UI가 변경되었는지 검증한다. baseline 부재/조건 불일치는 해당 비교 NOT_RUN 또는 BLOCKED로 기록하고 가능한 통합테스트는 계속한다. 현재 캡처를 기준으로 자동 등록해 회귀 PASS 처리하지 않는다. baseline 갱신은 차이와 근거를 보고하고 개발자 명시 승인 후만 수행한다. 디자인 수정은 docs/figma-fidelity.md 및 수정 목록 선보고·승인 규칙을 따른다.
