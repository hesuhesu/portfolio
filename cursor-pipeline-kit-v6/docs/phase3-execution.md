# 요구사항 기반 Phase3 실행 절차

이 문서는 `.cursor/agents/phase3-executor.md`의 필수 실행 절차다. 계획 작성만으로 종료하지 말고 실제 도구/명령으로 검증한다. Phase1/2 결과 없이도 현재 코드와 원본 요구사항으로 독립 실행한다. /reviewer는 코드 수정 없이 리뷰하고 /phase3는 먼저 검증을 수행하고 개발자 승인 후 승인한 오류만 수정 및 재검증한다.

## 1. 입력과 환경 확인
- phase3 명령의 RFP 선택 규칙을 따른다. 원본 요구사항기술서/명세서의 모든 관련 시트·행·부록을 읽고 파일/버전/SHA256/시트/행을 보존한다. Excel은 openpyxl 등으로 파싱한다. select-rfp는 선택/해시만 하고 내용을 읽지 않는다. 스캔 PDF는 추출/OCR 결과를 확인한다.
- 메뉴/scope로 범위를 선정하되 관련 공통 권한·선행 기능·제약을 포함한다. 누락 없이 대상 ID 목록과 제외 사유를 기록한다. ID 없으면 임시 ID와 원문 위치를 기록하고 원본은 변경하지 않는다. 모호한 기대값을 현재 구현대로 확정하지 않는다.
- 서버 URL, 실제 FE/BE 경로, package manager/lockfile, JDK/Gradle/Maven, 테스트 명령/계정/역할/DB 격리 상태, Figma node URL과 도구를 조사한다. 비밀값은 환경변수로만 전달한다.
- 기존 Playwright/JUnit 설정을 먼저 사용한다. 미설치면 docs/playwright-setup.md에 따라 최소 설치/병합을 직접 수행한다. 네트워크/권한이 막히면 필요한 명령과 사유를 보고하고 가능한 다른 검증을 계속한다. 기존 서버를 임의 종료하지 않고 직접 시작한 프로세스만 정리한다.

## 2. 요구사항 → 검증 가능한 시나리오
`scenarios.json`과 `requirements-matrix.csv`를 먼저 생성한다. 각 요구사항에 다음을 기록한다.
- requirementId, 원문 위치/내용, 우선순위, 수용 기준, 관련 화면/Figma/API/DDL
- scenarioId, 영역(DESIGN/FRONTEND/BACKEND/E2E/DB/NATIVE), 필수 여부와 적용/제외 사유
- 전제, 역할/계정, 테스트 데이터, 실행 단계, 구체적 기대값, 검증 수단, cleanup, 증거 경로
정상/필수값/경계값/오류/권한/중복/취소를 해당 규칙에 맞게 생성한다. 저장 기능은 요청 성공만 보지 말고 재조회/새로고침 결과까지 검증한다. 수용 기준이 불명확한 관련 시나리오는 BLOCKED로 남긴다.

## 3. 실제 수행
### 디자인
Figma MCP로 원본 frame/render/폰트/아이콘/간격을 확인하고 Playwright로 같은 viewport·상태·데이터의 스크린샷을 찍는다. 폰트 로딩 완료와 실제 computed style을 확인한다. 기존 visual-qa 역할을 사용한다. Figma가 없으면 반응형/overflow 검증은 진행하고 원본 일치 판정은 NOT_RUN이다. toHaveScreenshot은 승인된 브라우저 기준 이미지와 회귀 비교이며 Figma 직접 비교 도구가 아니다. 첫 실행 이미지 생성은 디자인 PASS 근거가 아니다. 실패 회피를 위한 기준 이미지 자동 갱신 금지.
### 프론트엔드
getByRole/getByLabel 등 사용자 의미 기반 locator와 web-first assertion을 사용한다. 렌더링/입력/validation/modal/버튼/링크/routing/새로고침/역할별 접근/반응형을 실제로 수행한다. 브라우저 pageerror, console error, requestfailed 및 관련 4xx/5xx를 수집한다. 예상된 validation/401/403과 예상하지 못한 실패를 구분한다. sleep 대신 상태/응답을 기다린다.
### 백엔드
Playwright request fixture로 실제 API의 상태·응답 계약·인증/권한·경계·오류·중복·저장 후 조회를 검증한다. 내부 업무 규칙/트랜잭션/롤백은 기존 JUnit/Spring Test/Mockito 및 필요한 테스트DB 통합테스트를 생성·실행한다. 실제 계약을 조사하고 임의 endpoint/필드/성공코드를 만들지 않는다. DB 직접 접근이 없으면 persistence의 API 관찰 결과와 DB 내부 미검증을 구분한다.
### E2E 및 회귀
실제 FE→BE→격리 테스트DB 사용자 시나리오를 실행한다. API mocking 테스트는 별도 표시하고 실제 통합 PASS로 합산하지 않는다. 인증 storageState는 역할별 분리하며 저장 파일/trace의 비밀정보를 보호한다. 공유 데이터 의존 테스트는 병렬 금지, run ID로 격리하고 생성 데이터만 finally/teardown으로 정리한다. RN native 카메라/푸시 등은 별도 에뮬레이터/실기기 검증으로 분리한다.

## 4. 수정 전 개발자 확인 (필수)
검증과 비수정 분석을 끝낸 뒤 코드/설정/테스트/기준 이미지 변경 후보를 `fix-proposals.md`에 먼저 작성하고 개발자에게 보여준다. 기존 오류를 고치기 위한 수정은 테스트 코드라도 승인 전에 수행하지 않는다. 검증을 위한 신규 테스트/증거 생성과 필요한 설치는 가능하되 기존 구현/설정 변경이 필요하면 이 확인 절차를 먼저 적용한다.

| 항목 ID | 요구사항 ID | 발견 문제 / 증거 | 수정할 파일·내용 | 수정 이유 | 영향 범위 / 위험 | 재검증 계획 |
|---|---|---|---|---|---|---|

목록을 보여준 후 반드시 “위 항목을 지금 수정할까요? 전체 수정 / 선택 항목만 수정(항목 ID) / 지금은 수정하지 않음 중 알려주세요.”라고 묻고 답을 기다린다. 시간 경과·무응답·Phase3 실행 요청만으로 수정 승인으로 해석하지 않는다. 개발자가 이미 이번 목록의 특정 항목 수정을 명시적으로 승인한 경우에는 해당 항목만 재질문 없이 진행한다.
- 전체/선택 승인: 승인 항목과 응답을 approval.md에 기록하고 해당 항목만 수정한다.
- 지금 수정하지 않음: 코드 수정 없이 검증 보고서와 수정 목록을 제출한다. 실제 실패는 FAIL로 유지한다.
- 대기: approval.md에 PENDING, 보고서에 수정 승인 대기를 기록한다. 검증 결과 상태는 그대로 유지하며 대기를 PASS로 처리하지 않는다.
- 승인 후 새 변경 항목/영향 확대가 발견되면 추가 목록을 먼저 보여주고 새 승인을 기다린다. 승인 범위 내 동일 오류 재검증/수정 사이클은 다시 묻지 않는다.

## 5. 승인된 수정 및 재검증
실패를 재현하고 요구사항/계약을 유지한 최소 코드 수정 후 관련 lint, format:check, backend test/build와 실패 테스트 및 영향 회귀를 다시 실행한다. 디자이너/FE/BE 역할을 필요에 따라 사용한다. 테스트 assertion을 약화하거나 요구사항을 바꿔 통과시키지 않는다. 최대 3회 수정 사이클 후 미해결을 FAIL/BLOCKED로 보고한다. 광범위한 신규 기능 구현이 필요한 누락은 NOT_IMPLEMENTED로 기록하며 요구사항 충족 결과는 FAIL이다. 재실행 이력과 첫 실패도 보존한다. 반복 통과/실패는 flaky 이슈로 기록한다.

## 6. 결과와 판정
artifacts/<scope>/phase3/에 rfp-lock.json, ddl-sources.json, scenarios.json, requirements-matrix.csv, traceability.json, environment.md, commands.json, design-report.md, frontend-report.md, backend-report.md, integration-report.md, fix-proposals.md, approval.md, fixes.md, status.json을 작성한다. Playwright HTML/JSON report, screenshot, trace, JUnit XML의 실제 경로를 연결한다.
각 실행에 명령/cwd/시각/exit code/시나리오ID/결과/증거를 보존하며 비밀값은 마스킹한다. 요구사항 상태와 시나리오 상태를 따로 집계한다. 각 필수 적용 검증이 실제 PASS여야 요구사항 PASS다. FAIL 우선, 그다음 BLOCKED, NOT_RUN 순으로 전체 상태를 판정한다. 적용 불가(N/A)는 명시 근거가 있을 때만 별도 집계하며 통과 수에 포함하지 않는다. 필수 검증이 없거나 RFP 없이 사용자 시나리오만 실행했다면 전체 요구사항 충족을 주장하지 않는다. 최종 보고에 PASS/전체 필수 적용 건수, 미구현·실패·차단·미실행, 재개 명령을 표시한다.

## v6 — 승인된 Phase1 디자인의 회귀 검증
Phase3에서는 FE+BE 통합/E2E 검증을 유지하고 artifacts/<scope>/phase1/visual-baseline/manifest.json이 있으면 현재 대상과 node/route/fixture/viewport/browser·OS/코드 및 승인 기록을 확인해 시각 회귀를 추가한다. 개발 과정에서 승인된 UI가 변경되었는지 검증한다. baseline 부재/조건 불일치는 해당 비교 NOT_RUN 또는 BLOCKED로 기록하고 가능한 통합테스트는 계속한다. 현재 캡처를 기준으로 자동 등록해 회귀 PASS 처리하지 않는다. baseline 갱신은 차이와 근거를 보고하고 개발자 명시 승인 후만 수행한다. 디자인 수정은 docs/figma-fidelity.md 및 수정 목록 선보고·승인 규칙을 따른다.
