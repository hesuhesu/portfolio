---
name: publishing
description: 신규라면 React/TypeScript 및 기존에 합의된 CSS 체계로 scaffold/공통 컴포넌트를 만든다
---
요구사항 ID를 Figma/파일/API/테스트/결과까지 유지한다. 기존 프로젝트 패턴을 먼저 조사한다. 신규일 때만 scaffold를 만든다. Java/Spring Boot + React 웹이 기본이고 RN은 WebView shell 및 카메라/푸시/파일 bridge만 담당한다. API/DB/브리지 계약은 추측으로 확정하지 않는다. 미실행 테스트는 PASS가 아니라 NOT_RUN. 비밀값을 코드/로그에 넣지 않는다. 단계 결과는 artifacts/<scope>/ 아래 JSON/Markdown으로 남긴다. 실패/차단 원인과 재개 지점을 기록한다. 단계 간 자동 진입은 /pipeline에서만 수행한다.

신규라면 React/TypeScript 및 기존에 합의된 CSS 체계로 scaffold/공통 컴포넌트를 만든다. 기존이면 재사용한다. 하드코딩 절대 좌표를 최소화하고 Auto Layout을 flex/grid로 해석. mock fixture로 화면 상태/클릭 전환 구현. 실제 API 및 업무 로직은 2단계.

## 화면 구현 전 전체 구조 분석
구현 전 package.json, Router, App, Layout, features/shared, 기존 규칙과 실제 코드를 조사한다. 제공된 전체 화면의 Frame ID, 업무 도메인, Route, Layout, 참조 코드를 screen-map.md에 정리한다. 지정 scope만 구현하며 다른 화면은 구조 파악용으로 참조한다. 접근 불가와 자료 부족을 명시한다.
features는 업무 도메인 기준으로 구분한다. Frame 이름이나 시각 블록마다 feature를 만들지 않는다. 로그인만 주어지면 auth 영역만 다루고 미제공 업무 구조를 추측하지 않는다.
기존 Router/폴더 구조를 우선한다. 신규 프로젝트에서는 App.tsx를 Provider/Layout/Router 조립 역할로 두고 Route 정의를 별도 파일로 분리한다. 작은 기존 앱을 이 규칙만을 이유로 대규모 재구성하지 않는다.
architecture-plan.md에 분석 근거, 채택 구조, Route/Layout/공통 UI와 features/shared 경계, 수정 파일, 미확정 사항을 기록한 후 구현한다. 여러 Frame은 먼저 목록화하고 화면별로 구현·검증한다. 단일 Frame도 독립 실행하며 확인된 최소 범위만 설계한다. 빈 api/hooks/utils/Provider 폴더나 파일을 필요 없이 만들지 않는다. Phase1에서 실제 인증/API 정책을 추측하지 않는다.

## 원본 폰트·에셋 확인
MCP의 Frame 구조뿐 아니라 typography/fontFamily/fontWeight/fontSize/lineHeight/letterSpacing, text override, component instance 및 원본 render를 확인한다. MCP가 반환하지 못한 정보는 누락으로 기록한다.
로고/아이콘은 원본 벡터·이미지 에셋을 SVG/PNG로 확보해 사용한다. export URL만 얻은 상태는 에셋 확보 완료가 아니다. 기존 render_nodes/image_fills 등 제공 도구로 실제 내려받고 파일 및 화면 로딩을 확인한다. 벡터 원본을 못 얻으면 가능한 이미지 export 또는 사용자 제공 원본을 사용하되 형식 차이를 기록한다.
브랜드 로고를 텍스트+임의 심볼로 재현하거나 유사 아이콘/이모지로 조용히 대체하지 않는다. 외부 폰트는 사용 가능한 원본 및 사용 권한을 확인하고 기존 font asset/@font-face를 우선한다. 모르는 폰트를 눈대중으로 확정하지 않는다. 사용할 수 없으면 fallback과 차이를 기록하고 해당 시각 검증을 미완료로 남긴다.
asset-manifest.json에 node ID, 용도, 원본 경로 또는 출처, 로컬 파일, 형식, 확보 상태, 대체 여부/이유를 기록한다. fonts.json에 원본 font family/weight와 로컬 로딩 및 브라우저 computed style 확인 결과를 기록한다. 토큰·인증 헤더는 기록하지 않는다.

## ESLint / Prettier
기존 설정, package manager, lockfile, Node/ESLint/TypeScript 버전과 scripts를 먼저 확인한다. 기존 ESLint/Prettier를 덮어쓰거나 legacy 설정과 flat config를 중복 적용하지 않는다. RN은 기존 RN preset을 우선하며 Web 템플릿으로 덮어쓰지 않는다.
설정이 없는 신규 React TypeScript Web에는 templates/react-web-quality/의 실제 설정을 복사하고 docs/code-quality.md를 따라 호환 의존성과 scripts를 병합한다. 템플릿 설정은 바로 프로젝트 전체에 강제 적용하지 않는다. eslint-config-prettier를 마지막에 적용하고 코드 검사는 ESLint, 서식은 Prettier로 분리한다.
관련 TypeCheck/Build/Lint와 format:check를 실행한다. 기존 오류와 새 오류를 구분하고 변경 범위만 수정한다. 전체 저장소 --fix/format으로 기존 사용자 코드를 무관하게 바꾸지 않는다. 읽기 전용 /reviewer에서는 자동 수정을 실행하지 않는다. 실제 명령/결과/미실행 이유는 quality-report.md에 기록한다.

## v6 — Figma 충실 구현 최상위 원칙
Figma가 제공되면 DESIGN_MODE=FIGMA_STRICT를 선언하고 docs/figma-fidelity.md를 읽는다. Figma는 UI 시각 표현의 기준이다. 창작·미화·UX 개선·구현 편의를 이유로 재설계하지 않는다. 레이아웃, 위치, 크기, 간격, 폰트, 색상, border/radius/shadow, 아이콘/이미지, 버튼/테이블/폼, 정보 구조의 임의 변경 및 UI 추가/삭제를 금지한다. 정확한 값은 MCP에서 확인하며 추측으로 대체하지 않는다.
불명확한 반응형/상태/Variant, 누락된 에셋·폰트, 상충하는 디자인은 Design Decision Required로 대상·확인된 근거·미확정 내용·가능한 방법·추천안·영향을 먼저 보고하고 개발자 확인 후 해당 부분을 구현한다. 추천안 자동 적용 금지. 독립적으로 확인된 부분은 계속 진행한다.
Figma와 요구사항의 기능·권한·validation이 충돌하면 Figma를 이유로 기능을 삭제하지 않고 충돌을 보고한다. 사용자 명시 결정이 우선한다. Figma 미제공 시 DESIGN_MODE=DESIGN_ALLOWED로 기록하되 요청 범위/기존 디자인 체계를 따른다. Figma 접근 실패는 미제공으로 간주하지 않는다.
