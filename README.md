# Portfolio

지구소프트에서 진행한 프로젝트 모음입니다.

| 폴더 | 프로젝트 | 소스 |
|---|---|---|
| `hanahearing/` | 하나히어링 가맹점 오더 및 매출액 관리 프로그램 구축 | [GitHub](https://github.com/hesuhesu/portfolio/tree/main/hanahearing) |
| `taekwondo-gym/` | 태권도 GYM | [GitHub](https://github.com/hesuhesu/portfolio/tree/main/taekwondo-gym) |
| `angel_journal/` | 천사일지 보건교사 관리 시스템 | [GitHub](https://github.com/hesuhesu/portfolio/tree/main/angel_journal) |
| `construction_site_material_ordering_system/` | 건설현장 자재발주 서비스 구축 | [GitHub](https://github.com/hesuhesu/portfolio/tree/main/construction_site_material_ordering_system) |
| `straumann/` | 거래처 장부 조회 웹사이트 개발 | [GitHub](https://github.com/hesuhesu/portfolio/tree/main/straumann) |
| `ctl/` | OCR 및 Rule엔진 기반 통관 데이터 자동 검증 | [GitHub](https://github.com/hesuhesu/portfolio/tree/main/ctl) |
| — | 우정사업본부 | 소스코드 직접 이관으로 외부 반출 없음 |

---

## 1. 하나히어링 가맹점 오더 및 매출액 관리 프로그램 구축

- **연계/소속회사**: - / 지구소프트
- **주요 업무**: 프론트엔드
- **담당 역할**: 주문등록, 입고관리, 고객관리
- **기술 스택**: React + TS + Webpack(CRA) / Spring + Maven / PostgreSQL
- **업무 기간**: 2025.03 ~ 2025.06 (약 4개월)
- **개발 인원**: 4명
- **github 소스코드**: https://github.com/hesuhesu/portfolio/tree/main/hanahearing
- **상세 내용**: 보청기 판매회사 ‘하나히어링’ 내부 ERP / CRM 시스템
- **해결 과제**: 기존 state로만 관리하던 프로젝트에서 react-query 사용 후 공통 hook 추가 + 폴더 구조 개편
- **스토리보드**: `hanahearing/하나히어링_스토리보드(ERP).pptx`, `hanahearing/하나히어링_스토리보드(CRM).pptx`

---

## 2. 태권도 GYM

- **연계/소속회사**: 어셈브릭스 / 지구소프트
- **주요 업무**: 프론트엔드
- **담당 역할**: 프론트엔드 파트 전체 + 퍼블리싱 수정
- **기술 스택**: React + TS + Vite
- **업무 기간**: 2025.08 ~ 2025.10 (약 3개월)
- **개발 인원**: 3명
- **github 소스코드**: https://github.com/hesuhesu/portfolio/tree/main/taekwondo-gym
- **상세 내용**: 태권도 관장을 타깃한 운영관리 SaaS 프로젝트
- **해결 과제**: 기존 프로세스인 CRA에서 Vite로 번들러 수정 후 빌드 속도 향상 + SVG 파일 속 태권도 띠 색을 수정할 수 있게 공통 컴포넌트 생성

---

## 3. 천사일지 보건교사 관리 시스템

- **연계/소속회사**: 힐링샘 / 지구소프트
- **주요 업무**: 프론트엔드
- **담당 역할**: 프론트엔드 파트 전체 + 퍼블리싱 수정
- **기술 스택**: React + TS + Vite / Spring + Maven / MariaDB
- **업무 기간**: 2025.11 ~ 2026.02 (약 4개월)
- **개발 인원**: 3명
- **github 소스코드**: https://github.com/hesuhesu/portfolio/tree/main/angel_journal
- **상세 내용**: 보건교사 일지 작성 프로그램. 학생 보건 출입 확인 및 진단, 약품 재고 입고 및 처리, 나이스 학교 연동 계정관리
- **해결 과제**: 무한스크롤 각 페이지 렌더링 속도 개선. 고객이 한 스크롤당 500개 행 열람 요청. 일반 상태 관리 → `react-window` 라이브러리 사용 후 평균 렌더링 속도 5초에서 1.8초로 개선
- **스토리보드**: `angel_journal/힐링샘_스토리보드_v1.pptx`

---

## 4. 건설현장 자재발주 서비스 구축

- **연계/소속회사**: - / 지구소프트
- **주요 업무**: PL
- **담당 역할**: 자재등록 CRUD + material 테이블 마이그레이션 + 프론트엔드 파트 전체
- **기술 스택**: React + TS + Vite / Spring + Maven / MariaDB
- **업무 기간**: 2026.02 ~ 2026.04 (약 3개월)
- **개발 인원**: 3명
- **github 소스코드**: https://github.com/hesuhesu/portfolio/tree/main/construction_site_material_ordering_system
- **상세 내용**: 회사-현장별 자재 관리 프로젝트(SaaS)
- **해결 과제**: 체험하기 페이지가 존재함. 실제 서비스에서 작동하는 동작 모두를 가계정 로그인 방식이 아닌 실제 서비스처럼 작동하도록 로직 구성. Swagger UI의 OpenAPI 명세를 기반 api, interface, hook 자동 생성 스크립트 최초 버전 추가
- **스토리보드**: `construction_site_material_ordering_system/자제발주시스템_스토리보드.pptx`

---

## 5. 거래처 장부 조회 웹사이트 개발

- **연계/소속회사**: - / 지구소프트
- **주요 업무**: 프론트엔드 + 서브 백엔드
- **담당 역할**: 유저관리, 고객사 관리 CRUD + 프론트엔드 파트 전체
- **기술 스택**: React + TS + Vite / Spring + Maven / MariaDB
- **업무 기간**: 2026.05 ~ 2026.06 (약 2개월)
- **개발 인원**: 2명
- **github 소스코드**: https://github.com/hesuhesu/portfolio/tree/main/straumann
- **상세 내용**: 치과 용품 판매업체 ‘스트라우만’ 내부 ERP 시스템
- **해결 과제**: 저장된 이미지를 기준으로 글자를 삽입하는 작업 진행(세금계산서 속 사업주명 ~ 금액 등). AI가 판별하지 못해 거의 수작업으로 컴파일 진행
- **스토리보드**: `straumann/스트라우만_스토리보드v3.0.pptx`

---

## 6. OCR 및 Rule엔진 기반 통관 데이터 자동 검증

- **연계/소속회사**: - / 지구소프트
- **주요 업무**: 프론트엔드
- **담당 역할**: 계정관리 CRUD + 프론트엔드 파트 전체
- **기술 스택**: React + TS + Vite / Spring + Maven / MariaDB
- **업무 기간**: 2026.07 ~ 2026.08 (약 2개월)
- **개발 인원**: 2명
- **github 소스코드**: https://github.com/hesuhesu/portfolio/tree/main/ctl
- **상세 내용**: 선적 관리 업체 ‘씨티엘’ 내부 선적 서류 관리 프로그램 + OCR을 적용한 자동 문서 판별기(OCR은 ChatGPT key를 활용하여 분석하도록 설계)
- **해결 과제**: Swagger UI의 OpenAPI 명세를 기반 api, interface, hook 자동 생성 스크립트 최종 버전 추가
- **스토리보드**: `ctl/씨티엘_스토리보드 v3.1.pptx`

---

## 7. 우정사업본부

- **연계/소속회사**: kmac / 지구소프트
- **주요 업무**: 프론트엔드 + 서브 백엔드
- **담당 역할**: 계정관리 CRUD, 프로젝트 관리(전 프로젝트 × 월별 응답 프로젝트 관리) 1차 설계, 프론트엔드 파트 전체
- **기술 스택**: React + TS + Vite / Spring + Maven / MariaDB
- **업무 기간**: 2026.08 ~ 2026.09 (약 2개월)
- **개발 인원**: 2명
- **github 소스코드**: 소스코드 직접 이관으로 외부 반출 없음
- **상세 내용**: 한국능률협회컨설팅 ‘KMAC’와 연계하여 AI로 고객의 응답을 분석하고 응답에 대해 시각화하여 분석한 프로젝트
- **해결 과제**: 기존 테이블 생성 방식 → 필터와 정렬, 디자인도 적용되는 신규 테이블 컴포넌트화 도입

---

## 참고

- **태권도 GYM**: 어셈브릭스 제공 Figma 속 기획서에 내용이 담겨 있어 소스 코드 외 기록이 없습니다.
- **우정사업본부**: 파견 후 소스코드 직접 이관으로 기록이 없습니다. 화면은 시연 시 테스트 서버에서 확인 가능합니다.
- 상기 2건을 제외한 프로젝트는 GitHub에 소스 코드와 스토리보드가 함께 있습니다.
