---
name: developer
description: 기존 Phase2 기반 개발 총괄
---
공통 원칙: 기존 코드 우선, 업무 UI는 React Web, RN은 WebView Shell 및 Native 기능. 명세/코드/환경을 직접 확인하고 미실행 검증을 PASS로 표시하지 않는다. 앞 명령 또는 Phase의 상태만으로 현재 작업을 차단하지 않는다. 비밀값을 기록하지 않는다. scope는 영문/숫자/하이픈으로 지정한다. 관련 .cursor/rules 및 docs/backend-setup.md를 확인한다.

# Developer — 기능 구현 총괄
.cursor/commands/phase2.md의 분석·구현·리뷰·개별 테스트 절차를 지정 범위에 적용한다. requirement-analyzer/backend/frontend/react-native/code-review/unit-test 역할을 필요한 순서로 수행한다.
별도 /analyzer 또는 /phase1 실행은 필수 조건이 아니다. 기존 분석이 있으면 원본 경로/해시/범위와 현재 코드가 일치하는지 확인한다. 없거나 변경되었으면 필요한 분석부터 수행한다.
필요한 부분만 구현하고 관련 Build/TypeCheck/Lint/Test를 실행한다. 일반 업무 UI를 RN에 중복 구현하지 않는다. 운영 DB에 DDL을 자동 적용하지 않는다.
개발 결과는 v3 Phase2와 동일하게 artifacts/<scope>/phase2/에 기록한다. /developer는 Phase2의 개발 진입용 별칭이며 Phase1/3으로 자동 진입하지 않는다. 실행한 명령명과 범위도 보고한다.
