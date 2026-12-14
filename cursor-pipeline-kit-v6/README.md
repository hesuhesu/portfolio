# Cursor 개발 파이프라인 v6

## 처음 사용하는 분을 위한 실행 가이드
1. ZIP 내용을 프로젝트 루트에 복사합니다. 기존 설정과 사용자 명세·DDL 파일은 병합합니다.
2. 요구사항은 docs/rfp/<프로젝트>_rfp_v1.0.xlsx에 넣고 실제 프로젝트명을 사용합니다.
3. 현행 DDL이 있다면 docs/ddl/에 넣습니다. 없으면 생략할 수 있습니다.
4. Cursor Agent 채팅에서 아래 명령을 선택해 실행합니다. 터미널에서 입력하지 않습니다.
5. scope는 작업 결과를 구분하는 영문 이름입니다. 사용자관리라면 users처럼 지정합니다.

### 자주 사용하는 단축 명령
| 명령 | 하는 일 | 코드 수정 | 결과 위치 |
|---|---|---|---|
| /analyzer | 요구사항과 기존 코드 분석, 구현 계획 작성 | 없음 | artifacts/<scope>/analyzer/ |
| /developer | 분석 후 필요한 기능 구현, 리뷰·개별 테스트 | 있음 | artifacts/<scope>/phase2/ |
| /reviewer | 원본 요구사항과 현재 구현 비교, 관련 검증 | 없음 | artifacts/<scope>/reviewer/ |

예시의 sample은 실제 프로젝트명으로 바꾸세요.
```text
/analyzer 프로젝트=sample scope=users 메뉴=사용자관리
/developer 프로젝트=sample scope=users 메뉴=사용자관리
/reviewer 프로젝트=sample scope=users 메뉴=사용자관리
```
세 명령은 독립 실행입니다. /developer는 /analyzer 미실행 시 필요한 분석부터 수행합니다. /reviewer는 현재 코드와 명세를 직접 검증합니다. 분석 결과를 재사용할 때는 원본 버전·해시와 현재 코드의 변경 여부를 확인합니다.
/developer는 기존 /phase2의 별칭입니다. /reviewer는 코드·요구사항 검증이며 실제 FE-BE 통합테스트는 /phase3를 사용하세요.
파일이 명령 목록에 나타나지 않는 환경에서는 아래처럼 직접 요청하세요.
```text
.cursor/commands/analyzer.md를 읽고 사용자관리 메뉴를 분석해줘.
프로젝트=sample, scope=users. 구현 코드는 수정하지 마.
```

### Agent 역할 안내
| Agent 파일 | 역할 |
|---|---|
| analyzer | 요구사항 분석을 시작하는 총괄 역할 |
| developer | 개발·리뷰·개별 테스트를 진행하는 총괄 역할 |
| reviewer | 코드 수정 없이 요구사항 충족 여부를 검증하는 총괄 역할 |
| requirement-analyzer | 메뉴별 요구사항과 기존 구현, DB/API 영향을 분석 |
| figma-analyzer | Figma 구조·토큰·컴포넌트 분석 |
| publishing | React Web 화면 퍼블리싱 |
| visual-qa | Figma와 구현 화면의 시각 차이 검증 |
| backend | Spring Boot API와 업무 로직 구현 |
| frontend | Web 업무 기능과 API 연동 구현 |
| react-native | WebView Shell, Native 기능과 Bridge 구현 |
| code-review | 변경 코드의 권한·트랜잭션·타입·회귀 위험 검토 |
| unit-test | 변경 범위의 개별 테스트 수행 |
| scenario-generator | 통합테스트 시나리오 작성 |
| integration-test | 실제 FE-BE 연동 검증 |
| regression-test | 기존 기능 영향 검증 |
| test-report | 테스트 결과와 미실행·실패 사항 정리 |

agents/ 파일은 역할 지침이고 commands/ 파일은 실행 진입점입니다. 파일 배치만으로 모든 Agent가 동시에 실행되는 것은 아닙니다. 실제 Subagent 지원 환경에서는 위임하고, 그렇지 않으면 한 Agent가 역할을 순서대로 수행합니다.
분석은 “무엇을 어떻게 구현할지”, 개발은 “필요한 코드를 구현”, 리뷰는 “원본 요구사항이 실제로 충족됐는지” 확인합니다. 이전 역할 실패만으로 다른 역할 전체를 차단하지 않습니다.

### 결과 확인하기
원본 명세와 진행 결과는 구분합니다. 이 키트는 development-state.md 대신 artifacts/<scope>/ 아래 역할·Phase별 기록과 추적표를 사용합니다.
- DONE: 구현과 필요한 검증 완료.
- PARTIAL: 일부 구현 또는 검증이 남음.
- NOT_IMPLEMENTED: 미구현.
- BLOCKED: 정책·입력·환경 부족으로 해당 작업을 진행할 수 없음.
- NOT_RUN: 해당 검증을 실제로 실행하지 못함.
빌드 성공만으로 전체 기능 완료라 하지 않습니다. 실제 통합·Native 기기 검증은 실행 결과가 있어야 완료로 판단합니다.

## 설치
ZIP의 .cursor / scripts / figma-publishing-mcp / docs / examples를 프로젝트 루트에 복사하세요. 기존 .cursor/mcp.json은 mcpServers를 병합하고 기존 토큰/서버 설정을 보존하세요. docs/rfp/와 docs/ddl/의 실제 사용자 파일은 덮어쓰지 마세요. 기존 코드 전체 재생성 없이 보완합니다. /download 명령은 없습니다.
Node.js 22 이상 필요. Excel 분석은 환경의 Excel 파서(예: Python openpyxl)가 필요합니다. scripts/select-rfp.mjs는 파일 선택/해시만 처리하며 Excel 내용 파싱은 Agent가 수행합니다.

## 각 단계 독립 실행
아래 명령은 Cursor Agent 채팅에 입력합니다. 터미널 명령이 아닙니다.
### Phase1: Figma + 퍼블리싱
`/phase1 scope=member mode=existing Figma=<node-id가 포함된 Frame URL>`
신규 프로젝트는 mode=new. RFP는 선택 사항. Figma 자료 및 브라우저 시각 비교 수단 필요.
### Phase2: 개발 + 리뷰 + 개별 테스트
`/phase2 프로젝트=프로젝트 scope=member`
Phase1 미실행이어도 기존 퍼블리싱/코드와 최신 RFP로 개발합니다. 특정 버전은 버전=1.0 추가.
기존 버전1 개발 코드 보완: 위 명령 뒤에 “기존 구현을 유지하고 Lombok, 역할별 패키지, Swagger 및 요구사항 누락만 보완해줘”를 덧붙이세요.
### Phase3: 통합테스트
`/phase3 프로젝트=프로젝트 scope=member 프론트=http://localhost:5173 백엔드=http://localhost:8080`
Phase1/2 미실행이어도 실행 가능합니다. 실제 서버/테스트 계정/격리DB 및 브라우저 도구가 필요합니다. RFP가 없으면 테스트할 사용자 시나리오를 명시하세요. 필요한 환경이 없으면 그 테스트만 BLOCKED/NOT_RUN으로 기록합니다.
### 선택적 연속 실행
`/pipeline 프로젝트=프로젝트 scope=member start=phase1 Figma=<URL>`
기본 start=phase2. 앞 단계 실패가 영향을 주는 작업만 차단하며 가능한 작업과 미완료를 보고합니다.

## 요구사항 명세서
`docs/rfp/프로젝트_rfp_v1.0.xlsx` 형식으로 저장. 숫자 버전 최고본 자동 선택(v1.10 > v1.2). 프로젝트명은 _rfp_v 앞 전체 문자열입니다. 여러 프로젝트이면 명시 필요, 같은 숫자 최고 버전이 여러 파일이면 충돌 보고. 임시 ~$ 파일 제외.
수동 선택 확인: `node scripts/select-rfp.mjs --project "프로젝트"`.
명시 버전: `node scripts/select-rfp.mjs --project "프로젝트" --version "1.0"`.
각 단계의 선택 파일/버전/SHA256은 artifacts/<scope>/phaseN/rfp-lock.json에 기록. Phase3는 명시 버전, 유효한 Phase2 대상, 최신 RFP 순으로 대상 검토. 변경/불일치는 보고하고 다른 단계 lock을 덮어쓰지 않습니다.

## DDL 자료 (선택)
`docs/ddl/현행_schema.sql` 및 코드값/업무규칙 Markdown을 넣으세요. docs/ddl/README.md에 프로젝트/엔진/환경/기준 파일을 적으면 명확합니다.
자료가 있으면 UI 필드 검토(Phase1), SQL/DTO/Mapper 구현(Phase2), 제약/저장 결과 검증(Phase3)에 사용. 없으면 진행합니다. 여러 스키마가 모호하면 관련 DB 작업만 차단하고 확인합니다. DDL 버전은 현행 적용본과 다를 수 있어 무조건 최고본을 선택하지 않습니다. SQL 자동 실행 없음.

## 구성과 결과
Lombok/패키지/Springdoc 및 퍼블리싱 보존·기능별 FE 구조 규칙 포함. 상세는 docs/backend-setup.md와 CHANGELOG.md.
Agent 역할/명령은 실행 지침이며 무인 개발을 보장하지 않습니다. 결과는 artifacts/<scope>/phaseN에 status.json/리뷰/테스트 증거/추적표/ddl-sources.json으로 남깁니다. PASS는 지정 범위의 실제 검증 기준이며 미실행은 별도 표시합니다.

## Figma MCP
읽기 전용 JS ESM MCP 6개 도구 유지. 의존성 설치/빌드 불필요.
Windows 사용자 환경변수 FIGMA_TOKEN에 읽기용 토큰을 설정하고 Cursor 완전 종료 후 재실행. .cursor/mcp.json의 ${env:FIGMA_TOKEN}은 그대로 둡니다. Phase2/3에서 Figma를 안 쓰면 토큰 불필요.
MCP는 구조/토큰/추론 후보/export URL을 반환; Agent가 코드와 에셋을 생성/저장하고 시각 검증. Variables는 플랜/권한 제한 가능.

## 로컬 테스트
`node --test scripts/test/*.test.mjs`
`cd figma-publishing-mcp` 후 `npm test`.
웹 통합은 Playwright/Browser, Native는 Android/iOS 별도 실기기 검증. 실제 Figma 계정/Spring 프로젝트/Swagger/E2E는 대상 환경에서 실행해야 합니다.

공식 참고: https://cursor.com/docs/mcp / https://cursor.com/docs/subagents / https://springdoc.org/ / https://projectlombok.org/setup/gradle

## v4: 여러 화면 분석 및 원본 디자인 보존
Phase1은 구현 전에 제공된 화면 목록과 기존 코드 구조를 분석합니다. 구현할 범위만 작업하고 로그인 하나만 제공된 경우 다른 업무를 추측하지 않습니다.
예: `/phase1 프로젝트=sample scope=auth mode=existing Figma=<로그인 Frame URL>` 뒤에 목록·상세 Frame URL을 구조 참고용으로 함께 전달하세요. 추가 화면은 참조용인지 구현 대상인지 명시합니다.
App.tsx 역할과 Route 정의, 업무 도메인 기준 features, 공통 Layout/컴포넌트 재사용 계획을 먼저 기록합니다. 폰트·로고·아이콘은 원본 확보 여부를 기록하고 중요한 대체가 남은 상태를 시각 PASS로 표시하지 않습니다.
추가 결과는 artifacts/<scope>/phase1/의 screen-map.md, architecture-plan.md, asset-manifest.json, fonts.json, quality-report.md에 남깁니다. 상세 체크는 docs/phase1-design-checklist.md를 참고하세요.

## v4: ESLint 및 Prettier
templates/react-web-quality/에 실제 ESLint flat config와 Prettier 설정 및 package.json 병합 예시가 있습니다. 사용 방법은 docs/code-quality.md를 참고하세요.
기존 설정이 있으면 우선 사용하고 신규 Web 프로젝트에만 템플릿을 적용합니다. RN 설정은 RN 프로젝트의 기존 preset을 따릅니다. Phase1/2와 개발·리뷰 역할에서 Lint 및 format:check를 확인합니다. 템플릿 파일이 ZIP에 있다고 의존성 설치나 대상 프로젝트 적용이 자동 완료되는 것은 아닙니다.

v4 검증 결과: docs/v4-verification.md.

## v6: Phase1 디자인 검증과 Figma Strict
Phase1: 요구사항/구조 분석 → Figma 충실 구현 → Playwright 실제 캡처(초기 1회) → Figma 대조 → 수정 목록 보고 → 개발자 승인 → 승인 항목 수정·재검증 → 승인된 baseline 저장.
Figma가 있으면 FIGMA_STRICT로 동작하고 디자인을 임의 변경하지 않습니다. 불명확한 디자인은 먼저 확인합니다. Phase1 실행 및 미설치 시 설치 지시문은 docs/playwright-setup.md, 자세한 검증은 docs/phase1-visual-verification.md에 있습니다.
Phase3의 FE+BE 통합/E2E 검증은 유지하며 승인된 Phase1 baseline이 있으면 시각 회귀도 수행합니다. Phase2는 승인된 UI를 보존합니다. 각 Phase는 이전 결과 없이도 독립 실행할 수 있으며 비교할 baseline이 없으면 그 비교만 미실행으로 기록합니다.
v5 전체 구성과 ESLint/Prettier, RFP/DDL, 17개 역할을 유지했습니다. v6 변경 목록은 CHANGELOG-v6.md, 검증 결과는 docs/v6-verification.md를 확인하세요.
