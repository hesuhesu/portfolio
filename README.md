# Portfolio

지구소프트에서 진행한 프로젝트 모음입니다.  
각 폴더는 당시 저장소의 프론트/백엔드 코드를 담고 있습니다.

| 폴더 | 프로젝트 |
|---|---|
| `hanahearing/` | 하나히어링 1·2차 |
| `taekwondo-gym/` | 태권도 GYM |
| `angel_journal/` | 천사일지 |
| `construction_site_material_ordering_system/` | 자재발주 시스템 |
| `straumann/` | 스트라우만 |
| `ctl/` | 관세법인 CTL |
| (로컬 미포함) | 우정사업본부 / VOC — 현재 이 저장소 작업본에 `voc/` 폴더 없음 |

공통 프론트 패턴은 React + TypeScript, 서버 상태는 TanStack Query, 전역 상태는 Jotai 계열입니다.  
백엔드가 있는 과제는 Spring Boot + Maven + MyBatis, 응답은 `{ code, message, result }` 형식입니다.

개발 파이프라인 키트 v6는 `cursor-pipeline-kit-v6/` 폴더에 원본과 동일하게 들어 있습니다.

---

## 1. 하나히어링 1, 2차 개발

- **연계/소속회사**: - / 지구소프트
- **주요 업무**: 프론트엔드
- **담당 역할**: 주문등록, 입고관리, 고객관리
- **기술 스택**: React + TS + Webpack(CRA) / Spring + Maven / PostgreSQL
- **업무 기간**: 2025.03 ~ 2025.06 (약 4개월)
- **개발 인원**: 4명
- **상세 내용**: 보청기 판매회사 ‘하나히어링’ 내부 ERP / CRM 시스템
- **해결 과제**: 기존 state로만 관리하던 프로젝트에서 react-query 사용 후 공통 hook 추가 + 폴더 구조 개편

### 코드 기준 분석

- 프론트: `hanahearing/hanahearing_frontend` — CRA(`react-scripts`), `@tanstack/react-query` 5.x
- 백엔드: `hanahearing/hanahearing_backend` — Spring Boot 3.4.4, Java 21, MyBatis, PostgreSQL, JWT(RS256)
- 도메인: 고객, 주문, 입고, 재고, 판매, 보험, SMS, 서비스여정 등 가맹 ERP
- 프론트 구조: `src/page/{도메인}` + `src/common/hooks` + API hook. 목록/상세 조회는 `useQuery`, 쓰기는 `useMutation`
- 백엔드 계층: Controller → Service → Mapper → XML. 권한은 `@AuthenticationPrincipal User` + 가맹 ID
- 이후 2차에서 모바일(`hanahearing_mobile`)·콜매니저 연동이 붙었고, 본 저장소에는 그 코드도 함께 들어 있음

---

## 2. 태권도 GYM

- **연계/소속회사**: 어셈브릭스 / 지구소프트
- **주요 업무**: 프론트엔드
- **담당 역할**: 프론트엔드 파트 전체 + 퍼블리싱 수정
- **기술 스택**: React + TS + Vite
- **업무 기간**: 2025.08 ~ 2026.10 (약 3개월)
- **개발 인원**: 3명
- **상세 내용**: 태권도 관장을 타깃한 운영관리 SaaS 프로젝트
- **해결 과제**: 기존 CRA에서 Vite로 번들러 수정 후 빌드 속도 향상 + SVG 속 태권도 띠 색을 바꿀 수 있게 공통 컴포넌트 생성

### 코드 기준 분석

- 웹: `taekwondo-gym/taekwondo_frontend` — Vite, React Query, Jotai, i18n
- 모바일 웹: `taekwondo-gym/taekwondo_mobile` — 동일 Vite 계열
- 이 저장소에는 Java 백엔드 폴더가 없음. 프론트 중심 과제
- 도메인: 수련생, 승급/심사, 출석, 일정(FullCalendar), 운영 관리
- 승급 화면에서 띠 타입(단색/줄/혼합)과 색을 다루는 UI가 있고, SVG 색 치환용 공통 컴포넌트로 띠 표현을 맞춤

---

## 3. 천사일지

- **연계/소속회사**: 힐링샘 / 지구소프트
- **주요 업무**: 프론트엔드
- **담당 역할**: 프론트엔드 파트 전체 + 퍼블리싱 수정
- **기술 스택**: React + TS + Vite / Spring + Maven / MariaDB
- **업무 기간**: 2026.11 ~ 2026.02 (약 4개월)
- **개발 인원**: 3명
- **상세 내용**: 보건교사 일지 작성 프로그램. 학생 보건 출입 확인 및 진단, 약품 재고 입고 및 처리, 나이스 학교 연동 계정관리
- **해결 과제**: 무한스크롤 각 페이지 렌더링 속도 개선. 한 스크롤당 500행 열람 요청. 일반 상태 관리 → `react-window` 적용 후 평균 렌더링 5초 → 1.8초

### 코드 기준 분석

- 프론트: `angel_journal/angel_journal_frontend` — Vite, React Query, `react-window` `List`
- 백엔드: `angel_journal/angel_journal_backend` — Spring Boot 3.5.6, MyBatis, MariaDB 멀티테넌트, JWT(RS256), Redis
- 가상 스크롤: `src/page/basic-data/tab1/features/List.tsx`에서 `react-window`로 대량 행만 그림
- 백엔드 도메인: 학생/증상/투약/일지/통계/커뮤니티, 운영자 설정(`owner`)
- 실시간: 진료 대기 SSE. 대량 목록 UX는 프론트 가상화 + 백엔드 조회 API 조합

---

## 4. 자재발주 시스템

- **연계/소속회사**: - / 지구소프트
- **주요 업무**: PL
- **담당 역할**: 자재등록 CRUD + material 테이블 마이그레이션 + 프론트엔드 파트 전체
- **기술 스택**: React + TS + Vite / Spring + Maven / MariaDB
- **업무 기간**: 2026.02 ~ 2026.04 (약 3개월)
- **개발 인원**: 3명
- **상세 내용**: 회사-현장별 자재 관리 SaaS
- **해결 과제**: 체험하기 페이지. 가계정 로그인이 아니라 실제 서비스와 같은 동작으로 체험 흐름을 구성

### 코드 기준 분석

- 프론트: `material_frontend` — Vite, React Query, 랜딩/체험하기 라우트 분리(데스크탑·모바일)
- 백엔드: `material_backend` — Spring Boot 3.3.5, MyBatis, JWT, 현장 노출 권한(`SitePermissionService`)
- 흐름: 회사/현장/팀 → 자재 마스터 → 자재요청 → 구매/발주 → 알림·대시보드
- 단가·합계는 권한에 따라 `비공개` 처리
- 스키마 변경은 Flyway가 아니라 `material_backend/추가개발 sql` 수동 스크립트
- 체험하기는 랜딩 CTA 이후 실제 화면 라우트로 진입하도록 구성

---

## 5. 스트라우만

- **연계/소속회사**: - / 지구소프트
- **주요 업무**: 프론트엔드 + 서브 백엔드
- **담당 역할**: 유저관리, 고객사 관리 CRUD + 프론트엔드 파트 전체
- **기술 스택**: React + TS + Vite / Spring + Maven / MariaDB
- **업무 기간**: 2026.05 ~ 2026.06 (약 1개월)
- **개발 인원**: 2명
- **상세 내용**: 치과 용품 판매업체 ‘스트라우만’ 내부 ERP
- **해결 과제**: 저장된 이미지 위에 글자 삽입(세금계산서의 사업주명~금액 등). AI 판별이 어려워 좌표 기반 수작업 컴파일에 가깝게 진행

### 코드 기준 분석

- 프론트: `straumann_frontend` — Vite, 거래/잔액/세금/계약/게시판
- 백엔드: `straumann_backend` — Spring Boot 3.3.5, MyBatis, HMAC JWT, OpenPDF
- 권한: `VendorScopeService`로 거래처 조회 범위 제한
- 세금계산서: 업로드·목록 API + PDF/이미지 위에 필드 좌표로 텍스트를 올리는 출력 흐름
- 조회 중심 B2B 포털. 이후 자재발주 백엔드 템플릿과 골격이 유사함

---

## 6. 관세법인 CTL

- **연계/소속회사**: - / 지구소프트
- **주요 업무**: 프론트엔드
- **담당 역할**: (미기입)
- **기술 스택**: React + TS + Vite / Spring + Maven / MariaDB
- **업무 기간**: YYYY. ~ YYYY. (약 2개월)
- **개발 인원**: 2명
- **상세 내용**: 선적 관리 업체 ‘씨티엘’ 내부 선적 서류 관리 + OCR 자동 문서 판별(ChatGPT/OpenAI 키로 분석)
- **해결 과제**: (미기입)

### 코드 기준 분석

- 프론트: `ctl_frontend` — Vite, 문서/OCR 컬럼 매핑, 진행·승인 화면
- 백엔드: `ctl_backend` — Spring Boot 3.4.2, MyBatis, HMAC JWT, 메뉴 비트 권한(`@RequireMenuPermission`)
- OCR: `OcrService` 등이 `OpenAiClient`로 선적서류 추출·검증·마크다운 변환
- 파이프라인: 서류 업로드 → OCR → 수입신고/사전검증 → 원본 비교 → 승인
- 메일: 데일리 리포트 IMAP 수집 스케줄
- 담당 역할·기간·해결 과제는 README 초안 기준으로 비어 있음. 코드상 프론트는 OCR 결과 확인·템플릿 컬럼·업무 화면 쪽이 중심

---

## 7. 우정사업본부

- **연계/소속회사**: kmac / 지구소프트
- **주요 업무**: 프론트엔드 + 서브 백엔드
- **담당 역할**: 계정관리 CRUD, 프로젝트 관리(전 프로젝트 × 월별 응답) 1차 설계, 프론트엔드 파트 전체
- **기술 스택**: React + TS + Vite / Spring + Maven / MariaDB
- **업무 기간**: 2026.08 ~ 2026.09 (약 2개월)
- **개발 인원**: 2명
- **상세 내용**: 한국능률협회컨설팅(KMAC)과 연계. AI로 고객 응답을 분석하고 시각화
- **해결 과제**: 기존 테이블 생성 방식 → 필터·정렬·디자인이 적용되는 신규 테이블 컴포넌트화

### 코드 기준 분석

- 대응 저장소는 보통 `voc/` (`kmac_frontend`, `kmac_backend`)
- **현재 이 portfolio 작업본에는 `voc` 폴더가 없음.** GitHub에도 해당 gitlink가 올라가 있지 않음
- 과제 성격: VOC/응답 수집, 프로젝트·월별 응답 관리, 계정, AI 분석 결과 시각화
- 테이블 컴포넌트화는 목록 화면 공통 패턴(필터, 정렬, 페이지)을 한 컴포넌트로 묶는 방향

---

## GitHub에서 보는 방법

원격: `https://github.com/hesuhesu/portfolio`

프로젝트 폴더는 일반 파일로 올라가 있습니다. 예: `https://github.com/hesuhesu/portfolio/tree/main/hanahearing`

`node_modules`, `target`, 로그, WAR, `application*.yml` 같은 비밀/대용량 파일은 `.gitignore`로 제외했습니다.  
`https://hesuhesu.github.io/portfolio/` 는 GitHub Pages가 꺼져 있으면 404입니다. 코드 확인은 저장소 URL을 사용하면 됩니다.
