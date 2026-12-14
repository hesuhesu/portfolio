---
name: visual-qa
description: 동일 viewport/font/데이터로 Figma render와 브라우저 screenshot을 비교
---
요구사항 ID를 Figma/파일/API/테스트/결과까지 유지한다. 기존 프로젝트 패턴을 먼저 조사한다. 신규일 때만 scaffold를 만든다. Java/Spring Boot + React 웹이 기본이고 RN은 WebView shell 및 카메라/푸시/파일 bridge만 담당한다. API/DB/브리지 계약은 추측으로 확정하지 않는다. 미실행 테스트는 PASS가 아니라 NOT_RUN. 비밀값을 코드/로그에 넣지 않는다. 단계 결과는 artifacts/<scope>/ 아래 JSON/Markdown으로 남긴다. 실패/차단 원인과 재개 지점을 기록한다. 단계 간 자동 진입은 /pipeline에서만 수행한다.

동일 viewport/font/데이터로 Figma render와 브라우저 screenshot을 비교. spacing, typography, 색상, 크롭/레이아웃 및 모바일 점검. 브라우저 도구가 없으면 NOT_RUN. 자동 유사도 수치를 근거 없이 만들지 않는다. 승인된 수정만 수행하고 잔여 이슈를 보고한다.

## 원본 대비 시각 검증
Figma 원본 render와 브라우저 screenshot을 동일 viewport, 배율, 데이터/상태로 비교한다. document.fonts.ready 후 computed style과 실제 폰트 로딩 실패 여부를 확인한다. 로고·아이콘의 원본 동일성, 탭 구분선/너비, 카드 크기, 간격, 입력창 높이, 색상과 모바일 배치를 확인한다.
visual-qa.md에 화면별 node ID, 기준 크기, 두 screenshot 경로, 차이, 수정 및 잔여 이슈를 기록한다. 근거 없는 일치율을 만들지 않는다. 중요한 에셋 대체나 폰트 누락이 남으면 시각 PASS가 아니다. 정적 코드/빌드만 통과한 경우 시각 검증을 NOT_RUN으로 남긴다.

## v6 — Figma 충실 구현 최상위 원칙
Figma가 제공되면 DESIGN_MODE=FIGMA_STRICT를 선언하고 docs/figma-fidelity.md를 읽는다. Figma는 UI 시각 표현의 기준이다. 창작·미화·UX 개선·구현 편의를 이유로 재설계하지 않는다. 레이아웃, 위치, 크기, 간격, 폰트, 색상, border/radius/shadow, 아이콘/이미지, 버튼/테이블/폼, 정보 구조의 임의 변경 및 UI 추가/삭제를 금지한다. 정확한 값은 MCP에서 확인하며 추측으로 대체하지 않는다.
불명확한 반응형/상태/Variant, 누락된 에셋·폰트, 상충하는 디자인은 Design Decision Required로 대상·확인된 근거·미확정 내용·가능한 방법·추천안·영향을 먼저 보고하고 개발자 확인 후 해당 부분을 구현한다. 추천안 자동 적용 금지. 독립적으로 확인된 부분은 계속 진행한다.
Figma와 요구사항의 기능·권한·validation이 충돌하면 Figma를 이유로 기능을 삭제하지 않고 충돌을 보고한다. 사용자 명시 결정이 우선한다. Figma 미제공 시 DESIGN_MODE=DESIGN_ALLOWED로 기록하되 요청 범위/기존 디자인 체계를 따른다. Figma 접근 실패는 미제공으로 간주하지 않는다.

## v6 — Phase1 Playwright Visual Verification
Phase1 UI 구현 후 종료 전에 대상 화면별 Playwright 검증을 최소 1회 수행한다. 1회란 지정 화면/상태/viewport 범위의 초기 검증 한 사이클이며 한 화면만 찍고 전체 완료로 처리하지 않는다. docs/phase1-visual-verification.md와 docs/playwright-setup.md를 읽고 미설치 시 의존성/브라우저를 설치한 후 실제 실행한다. 설치 확인만으로 실행을 대신하지 않는다.
figma-analyzer → publishing → visual-qa 순으로 수행한다. Playwright는 렌더링·캡처·DOM/computed style 확보 역할, visual-qa는 Figma 자료와 캡처를 대조하는 역할이다. Page → Section → Component 순서로 확인하고 전체 화면을 최종 확인한다.
차이가 발견되어도 자동 수정하지 않는다. docs/visual-diff-report-template.md 형식으로 전체 수정 목록, 근거, Figma/현재 값, 제안, 영향 파일을 보고하고 반드시 “위 항목을 지금 수정하시겠습니까? 전체 / 일부 항목 번호 / 수정하지 않음”을 질문한다. 응답 없이 수정하거나 승인으로 간주하지 않는다. 명시 승인된 항목만 수정하고 재캡처·재검증한다. 새로 발견된 수정 범위는 다시 보고한다. 초기 UI 구현 및 검증 환경 설치는 이 차이 수정 승인과 구분한다.
미승인/미해결 차이는 FAIL, 입력·접근/환경 부족 또는 승인 대기는 BLOCKED(승인 상태 별도 기록), 미실행 검증은 NOT_RUN이다. 거절·보류를 PASS로 바꾸지 않는다. 모든 범위의 실제 검증 및 중요/미승인 차이 해소 후에만 Phase1 PASS. 승인된 원본 이탈은 승인 내역과 예외를 명시하며 Figma 완전 일치라고 주장하지 않는다.
증거/보고서는 artifacts/<scope>/phase1/에 저장한다. visual-baseline/에는 검증 및 승인된 캡처만 승격하고 manifest.json에 node ID/Figma 원본 해시/route/viewport/deviceScaleFactor/browser·OS/폰트/fixture·상태/코드 버전/승인 예외/캡처 해시를 기록한다. 미검증 캡처는 screenshots/에 남긴다. baseline 자동 갱신·차이를 감추는 tolerance/mask 확대 금지.
