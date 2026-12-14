# v6 변경점 (v5 대비)
- Phase1에 Playwright 캡처 기반 Visual QA 초기 1회 필수 수행 및 승인 수정 후 재검증 추가.
- FIGMA_STRICT 선언, 임의 디자인 재해석/에셋 대체/구조 변경 금지.
- 미확정 디자인은 Design Decision Required로 보고 후 확인.
- Visual Diff Report 선보고 및 지금 수정할지 질문, 승인 항목만 수정.
- Playwright 미설치 시 의존성·Chromium 설치 후 실제 실행하도록 지시문 추가.
- Phase1 승인된 visual-baseline 및 재현 조건 manifest 저장.
- Phase3 통합/E2E 유지, 승인된 Phase1 기준의 시각 회귀 추가.
- Phase2 승인 디자인 보존, 단계 독립 실행 및 baseline 없는 비교의 미실행 표시 유지.
- Phase1 전용 설정/캡처 예제 및 보고서 템플릿 추가.
- README의 이전 v4/v3.1 표기 정리. 기존 v5 역할·MCP·RFP·DDL·코드 품질 설정 유지.

# v4 변경점 (v3.1 대비)
- Phase1에 전체 제공 화면 목록 및 기존 Router/Layout/features 분석 추가.
- App 조립 역할, Route 분리, 업무 도메인 기준 features 및 최소 파일 생성 원칙 추가.
- 단일 화면도 독립 실행하되 미제공 업무 구조를 추측하지 않도록 보완.
- 원본 폰트/로고/아이콘 수집·실파일 확보·대체 이력 및 실제 시각 검증 강화.
- screen-map/architecture-plan/asset-manifest/fonts/quality-report 산출물 추가.
- ESLint flat config + Prettier 설정 + 의존성/scripts 병합 템플릿 추가.
- 기존 설정 보존, RN preset 유지, 변경 범위 검증 및 reviewer 자동 수정 금지.
- v3.1 단축 명령, 독립 Phase 실행, DDL/RFP/Figma MCP 기능 유지.

# v4 검증 결과
- 기존 RFP/MCP 테스트: 11/11 통과.
- ESLint 설정 문법 검사: 통과.
- 임시 React TypeScript 프로젝트에서 템플릿 의존성 설치 및 ESLint 로딩: 통과.
- 정상 TSX 샘플 lint: 통과.
- 조건부 React Hook 및 미사용 변수 샘플: 오류 2개를 예상대로 검출.
- Prettier format:check: 정상 샘플 및 설정 파일 통과. 최초 설정 파일 서식 차이를 수정 후 재검증.
- 기존 v3.1 파일 중 의도한 변경 파일 외 바이트 일치 확인 및 ZIP 무결성: 통과.
- 실제 사용자 프로젝트의 Router/다중 Frame/폰트·에셋·브라우저 시각 일치: 미실행.
- 실제 Cursor 명령 실행 및 Android/iOS 런타임 검증: 미실행.

샘플은 도구 설정이 동작하는지 검증합니다. 사용자 프로젝트의 Lint/Build 및 시각 일치를 보장하는 검증은 아닙니다.

# v3.1 변경점 (v3 대비)
- /analyzer, /developer, /reviewer 단축 명령 3개 추가.
- analyzer/developer/reviewer 총괄 역할 파일 3개 추가. 기존 13개 역할 유지.
- /analyzer: 분석 전용. 원본 요구사항, 기존 코드, DDL 및 구현 계획 확인.
- /developer: 기존 Phase2의 개발 진입 별칭. 사전 분석 명령 없이 필요한 분석부터 수행.
- /reviewer: 구현 코드 수정 없이 원본 요구사항 충족·코드 검증. Phase3 통합테스트와 구분.
- 분석·리뷰 결과를 역할별 폴더에 기록하여 기존 Phase 기록을 덮어쓰지 않음.
- README에 최초 실행 순서, 명령 예시, 전체 Agent 역할, 결과 상태 설명 추가.
- 기존 독립 실행 Phase1/2/3, DDL 참조, RFP 버전 선택, Figma MCP 및 테스트 코드는 유지.

## v3.1 검증 결과
| 검증 항목 | 결과 |
|---|---|
| 신규 명령 3개와 역할 3개의 참조 파일 존재 | 통과 |
| 명령별 독립 실행 및 코드 수정 제한 지침 | 문서 검사 통과 |
| /developer와 기존 Phase2 연결 | 문서 검사 통과 |
| RFP 선택 스크립트 테스트 | 6/6 통과 |
| Figma MCP 테스트 | 5/5 통과 |
| v3 기존 파일 보존 | README·CHANGELOG 제외 42개 파일 바이트 일치 |
| ZIP 무결성 | 통과 |
| 실제 Cursor 슬래시 명령 노출·역할 실행 | 미실행, 사용자 Cursor 환경 검증 필요 |
| 실제 Figma API·대상 프로젝트 개발·실기기 테스트 | 미실행 |

문서 검사는 지침의 존재와 참조 정확성을 확인합니다. 실제 Agent가 해당 지침을 수행했다는 검증은 아닙니다.

# v3 변경점 (v2 대비)
- Phase1/Phase2/Phase3 모두 독립 실행. 이전 단계 미완료만으로 다음 단계 차단하지 않음.
- Phase3: 기존 코드/실행 환경과 현재 요구사항 또는 지정 시나리오로 직접 통합테스트 가능.
- docs/ddl/ 추가. SQL/코드값/업무 규칙 자료가 있으면 각 단계에서 참조, 없으면 진행.
- DDL 현행본/설계안/migration 구분, 스키마-RFP 충돌 및 참조 파일/해시 기록. DDL 자동 실행 없음.
- RFP lock을 단계별 폴더로 분리. 최신 숫자 버전 선택 로직 유지; Phase3의 실제 선택 버전 보고.
- 퍼블리싱 완료 상태의 프론트 기능별 api/hooks/utils/types/validation/선택 bridge 및 공통 shared 규칙 추가.
- Lombok/패키지 분리/Springdoc 검증 지침과 Figma MCP 6개 도구 유지.
- README를 독립 실행 방법/DDL 사용법으로 갱신.
- /download 및 설치 자동화는 포함하지 않음. ZIP 수동 병합 방식.

실제 대상 프로젝트 코드/DB 수정은 Cursor에서 실행할 때 수행. 키트의 테스트 통과와 실제 프로젝트 검증을 구분합니다.
