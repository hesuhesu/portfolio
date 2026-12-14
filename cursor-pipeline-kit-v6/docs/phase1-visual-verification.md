# Phase1 실행 절차

## v6 — Phase1 Playwright Visual Verification
Phase1 UI 구현 후 종료 전에 대상 화면별 Playwright 검증을 최소 1회 수행한다. 1회란 지정 화면/상태/viewport 범위의 초기 검증 한 사이클이며 한 화면만 찍고 전체 완료로 처리하지 않는다. docs/phase1-visual-verification.md와 docs/playwright-setup.md를 읽고 미설치 시 의존성/브라우저를 설치한 후 실제 실행한다. 설치 확인만으로 실행을 대신하지 않는다.
figma-analyzer → publishing → visual-qa 순으로 수행한다. Playwright는 렌더링·캡처·DOM/computed style 확보 역할, visual-qa는 Figma 자료와 캡처를 대조하는 역할이다. Page → Section → Component 순서로 확인하고 전체 화면을 최종 확인한다.
차이가 발견되어도 자동 수정하지 않는다. docs/visual-diff-report-template.md 형식으로 전체 수정 목록, 근거, Figma/현재 값, 제안, 영향 파일을 보고하고 반드시 “위 항목을 지금 수정하시겠습니까? 전체 / 일부 항목 번호 / 수정하지 않음”을 질문한다. 응답 없이 수정하거나 승인으로 간주하지 않는다. 명시 승인된 항목만 수정하고 재캡처·재검증한다. 새로 발견된 수정 범위는 다시 보고한다. 초기 UI 구현 및 검증 환경 설치는 이 차이 수정 승인과 구분한다.
미승인/미해결 차이는 FAIL, 입력·접근/환경 부족 또는 승인 대기는 BLOCKED(승인 상태 별도 기록), 미실행 검증은 NOT_RUN이다. 거절·보류를 PASS로 바꾸지 않는다. 모든 범위의 실제 검증 및 중요/미승인 차이 해소 후에만 Phase1 PASS. 승인된 원본 이탈은 승인 내역과 예외를 명시하며 Figma 완전 일치라고 주장하지 않는다.
증거/보고서는 artifacts/<scope>/phase1/에 저장한다. visual-baseline/에는 검증 및 승인된 캡처만 승격하고 manifest.json에 node ID/Figma 원본 해시/route/viewport/deviceScaleFactor/browser·OS/폰트/fixture·상태/코드 버전/승인 예외/캡처 해시를 기록한다. 미검증 캡처는 screenshots/에 남긴다. baseline 자동 갱신·차이를 감추는 tolerance/mask 확대 금지.

1. 화면/route/node/viewport/상태 목록과 원본 render를 확보한다. 원본 없는 상태를 일치 PASS로 처리하지 않는다.
2. 기존 package manager/lockfile/config/Node 및 로컬 @playwright/test 확인 후 없으면 설치한다. 설치 실패는 명령·오류·재개 방법을 남긴다.
3. FE dev 서버를 실제 프로젝트 명령으로 시작하고 접속 확인한다. Phase1은 승인된 mock fixture를 사용할 수 있고 업무 API 구현은 하지 않는다.
4. 원본 크기의 viewport 및 같은 deviceScaleFactor를 설정한다. page.goto 후 화면 전용 ready locator, document.fonts.ready, 이미지 decode/완료를 기다린다. 고정 sleep 또는 networkidle만으로 준비 완료를 판단하지 않는다. 데이터·시각·animation을 재현 가능하게 고정한다.
5. Playwright로 전체 화면과 필요한 section/component를 캡처한다. computed style과 bounding box도 확인한다. 템플릿은 tests/visual에 배치하며 별도 실행 설정은 templates/playwright/phase1.config.ts를 참고한다.
6. Layout/위치/크기/padding/margin/gap/alignment/typography/color/background/border/radius/shadow/icon/image/table/form/button/반응형을 원본과 대조한다. 미제공 viewport·상태는 추론 PASS가 아니라 미확정으로 기록한다.
7. 차이 보고 → 개발자 승인 → 승인 항목 수정 → 해당 화면 및 영향 범위 재검증. 차이 없으면 수정 질문은 생략 가능하다.
8. visual-qa.md, visual-diff-report.md, approvals.json, screenshots/, visual-baseline/manifest.json 및 status.json에 증거를 남긴다.

Playwright toHaveScreenshot은 승인된 브라우저 baseline과의 회귀 비교다. Figma export와 브라우저 screenshot은 폰트 렌더링 등이 다를 수 있어 곧바로 동일 픽셀 baseline으로 취급하지 않는다. Figma 충실도는 원본 수치/에셋/이미지 대조와 함께 판단한다. 임의 일치율을 보고하지 않는다.
