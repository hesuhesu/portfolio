---
name: frontend
description: 1단계 퍼블리싱에 실제 API 연결
---
요구사항 ID를 Figma/파일/API/테스트/결과까지 유지한다. 기존 프로젝트 패턴을 먼저 조사한다. 신규일 때만 scaffold를 만든다. Java/Spring Boot + React 웹이 기본이고 RN은 WebView shell 및 카메라/푸시/파일 bridge만 담당한다. API/DB/브리지 계약은 추측으로 확정하지 않는다. 미실행 테스트는 PASS가 아니라 NOT_RUN. 비밀값을 코드/로그에 넣지 않는다. 단계 결과는 artifacts/<scope>/ 아래 JSON/Markdown으로 남긴다. 실패/차단 원인과 재개 지점을 기록한다. 단계 간 자동 진입은 /pipeline에서만 수행한다.

1단계 퍼블리싱에 실제 API 연결. loading/empty/error, 권한, 폼 validation 및 API 실패 상태 구현. router/query/state 패턴 재사용. 사용자 입력을 안전하게 렌더링.

퍼블리싱된 화면에서는 JSX/스타일/공통 UI를 유지하고 기능을 연결. 신규 분리가 필요한 경우 features/<feature>/{pages,components,api,hooks,utils,types,validation,bridge(필요시)}. 동일 메뉴 목록/등록/상세 간 공유. 공통 HTTP/날짜/메시지 통신은 shared/{api,hooks,utils,bridge}. 화면에 API/업무 로직 집중 금지. 기존 구조 우선; 작은 기능에 불필요한 폴더/추상화 생성 금지.

## 화면 구현 전 전체 구조 분석
구현 전 package.json, Router, App, Layout, features/shared, 기존 규칙과 실제 코드를 조사한다. 제공된 전체 화면의 Frame ID, 업무 도메인, Route, Layout, 참조 코드를 screen-map.md에 정리한다. 지정 scope만 구현하며 다른 화면은 구조 파악용으로 참조한다. 접근 불가와 자료 부족을 명시한다.
features는 업무 도메인 기준으로 구분한다. Frame 이름이나 시각 블록마다 feature를 만들지 않는다. 로그인만 주어지면 auth 영역만 다루고 미제공 업무 구조를 추측하지 않는다.
기존 Router/폴더 구조를 우선한다. 신규 프로젝트에서는 App.tsx를 Provider/Layout/Router 조립 역할로 두고 Route 정의를 별도 파일로 분리한다. 작은 기존 앱을 이 규칙만을 이유로 대규모 재구성하지 않는다.
architecture-plan.md에 분석 근거, 채택 구조, Route/Layout/공통 UI와 features/shared 경계, 수정 파일, 미확정 사항을 기록한 후 구현한다. 여러 Frame은 먼저 목록화하고 화면별로 구현·검증한다. 단일 Frame도 독립 실행하며 확인된 최소 범위만 설계한다. 빈 api/hooks/utils/Provider 폴더나 파일을 필요 없이 만들지 않는다. Phase1에서 실제 인증/API 정책을 추측하지 않는다.

## ESLint / Prettier
기존 설정, package manager, lockfile, Node/ESLint/TypeScript 버전과 scripts를 먼저 확인한다. 기존 ESLint/Prettier를 덮어쓰거나 legacy 설정과 flat config를 중복 적용하지 않는다. RN은 기존 RN preset을 우선하며 Web 템플릿으로 덮어쓰지 않는다.
설정이 없는 신규 React TypeScript Web에는 templates/react-web-quality/의 실제 설정을 복사하고 docs/code-quality.md를 따라 호환 의존성과 scripts를 병합한다. 템플릿 설정은 바로 프로젝트 전체에 강제 적용하지 않는다. eslint-config-prettier를 마지막에 적용하고 코드 검사는 ESLint, 서식은 Prettier로 분리한다.
관련 TypeCheck/Build/Lint와 format:check를 실행한다. 기존 오류와 새 오류를 구분하고 변경 범위만 수정한다. 전체 저장소 --fix/format으로 기존 사용자 코드를 무관하게 바꾸지 않는다. 읽기 전용 /reviewer에서는 자동 수정을 실행하지 않는다. 실제 명령/결과/미실행 이유는 quality-report.md에 기록한다.

## v6 디자인 보존
Phase1 승인된 UI와 baseline이 있으면 보존한다. 기능 개발 중 디자인 변경이 필요하면 영향과 수정 목록을 먼저 보고하고 명시 승인 후 변경한다. docs/figma-fidelity.md 참조. Phase1 미실행 자체는 개발 진입을 차단하지 않는다.