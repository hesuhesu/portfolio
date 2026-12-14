# test_meal_frontend `src/scripts` 매뉴얼

이 문서는 `test_meal_frontend/src/scripts`에 있는 **편의 스크립트(코드 생성/검증/정리/분석)**의 목적과 사용법을 정리합니다.

> 권장: `test_meal_frontend` 폴더에서 실행하세요.
>
> ```bash
> cd test_meal_frontend
> ```

> **HTML 버전:** 브라우저에서 보기 좋은 통합 매뉴얼은 `npm run scripts:manual` 실행 후  
> `src/scripts/scripts-manual.html` 을 열면 됩니다. (Scripts 매뉴얼 + API Layer Generator)

---

## 공통 안내

### 실행 방식

- 대부분 `package.json`에 `npm run ...` 형태로 연결되어 있습니다.
- TypeScript 스크립트는 `tsx`로 실행합니다.

### 실패(Exit code) 정책

- `unused:check`, `bundle:compare` 같은 “검증형” 스크립트는 문제가 있으면 **exit 1**로 종료합니다. CI 연동에 적합합니다.

### npm scripts 요약

| 스크립트 | 설명 |
| --- | --- |
| `api:gen` | OpenAPI → API/Hook/Interface/Mock 생성 |
| `api:check` | OpenAPI 스펙 변경 diff |
| `page:gen` | 빈 pages 폴더에 레이어 틀 생성 |
| `backup:gen` | `src` → `src/backup` 복사 |
| `folder:del` | `src` 하위 폴더 대화형 삭제 |
| `clean` | 미사용 import 제거 + Prettier |
| `unused:check` | 미참조 자산 탐지 |
| `bundle:analyze` | prod 빌드 + 번들 리포트 |
| `bundle:baseline` | baseline.raw.json 갱신 |
| `bundle:compare` | baseline 대비 증감 비교 |
| `bundle:check` | analyze → baseline/compare 원커맨드 |
| `mock:test` | MSW mock 정적·런타임 검증 |
| `scripts:manual` | MD → `scripts-manual.html` 빌드 |

---

## 1) API 레이어/Hook/Interface 생성 (`api:gen`)

### 목적

- OpenAPI 명세(`SPEC_URL`)를 읽어 **staging** 출력을 생성합니다.
  - `src/test/apis/*`
  - `src/test/interfaces/*`
  - `src/test/hooks/*`
  - `src/test/mocks/*`
- 공유 인프라: `src/apis/current-api.json`, `src/apis/util/blob.ts`
- diff 검토 후 `src/apis`, `src/hooks`, `src/interfaces` 등 **운영 경로**에 반영

### 실행

```bash
npm run api:gen
```

### 사전 준비

```env
SPEC_URL=http://localhost:8080/v3/api-docs
```

### 상세 매뉴얼

- `src/scripts/generate-api-layer-manual.md`
- HTML: `npm run scripts:manual` → `scripts-manual.html`

---

## 2) API 스펙 변경 감지/기준 갱신 (`api:check`)

### 목적

- `current-api.json`(최신)과 `api-spec.json`(기준)을 비교해 API 변경 여부를 출력합니다.
- 변경이 있으면 기준 갱신 여부(y/n)를 묻습니다.

### 실행

```bash
npm run api:check
```

### 동작 개요

- `src/apis/current-api.json`이 없으면 “먼저 api:gen 실행” 안내
- 기준(`src/apis/api-spec.json`)이 없으면 새로 생성 후 종료
- 변경이 있으면 diff 출력 → 갱신 여부 질문

---

## 3) 페이지 레이어 기본 틀 생성 (`page:gen`)

### 목적

- `src/pages` 하위 **비어 있는 폴더**에 페이지 레이어 기본 구조를 생성합니다.
  - `features/`
  - `mod/`
  - `hooks/` (페이지 전용 UI hook — `test_meal-hooks-placement` 규칙)
  - `{PascalCase}.tsx` 진입 컴포넌트

### 실행

```bash
npm run page:gen
```

### 안전장치

- 대상 폴더가 **비어 있지 않으면 skip**합니다.

---

## 4) 소스 백업 생성 (`backup:gen`)

### 목적

- `src` 전체(또는 `backup-script.ts`의 `INCLUDE_LIST`로 선택)를 `src/backup`으로 복사합니다.

### 실행

```bash
npm run backup:gen
```

### 주의

- `src/backup`은 타입체크/린트에서 제외됩니다.
- 실행 시 기존 `src/backup`은 삭제 후 재생성됩니다.

---

## 5) 폴더 삭제 도우미 (`folder:del`)

### 목적

- `src` 아래 특정 폴더 이름을 대화형으로 입력받아 삭제합니다.

### 실행

```bash
npm run folder:del
```

### 주의

- `scripts` 폴더는 보호됩니다.
- **재귀 삭제** — 복구 어려움.

---

## 6) import 정리 + Prettier (`clean`)

### 목적

- `src/**/*.{ts,tsx,js,jsx}` 대상:
  - **기본:** 미사용 import 제거 + Prettier
  - **선택(y):** organize imports(순서 재정렬) + Prettier
- tinymce 등 side-effect import 보호 로직 포함

### 실행

```bash
npm run clean
```

### 참고

- `src/backup/**`, `src/mocks/**`, `src/common/components/editor/**` 등은 ignore 대상입니다.

---

## 6.5) Mock(MSW) 기반 테스트 (`mock:test`) ⭐ 권장

### 목적

`api:gen`으로 생성되는 mock의 품질을 자동 검증합니다.

- **정적:** handler → data JSON 참조·파싱 유효성
- **런타임(msw/node):** fetch 응답이 mock JSON과 일치하는지

### 실행

```bash
npm run mock:test
```

### 권장 시점

- `npm run api:gen` 직후
- PR/CI에서 mock·handler 변경 회귀 방지

---

## 7) 미참조 자산 탐지 (`unused:check`)

### 목적

- `src/assets/**`, `public/assets/**` 중 코드·스타일·HTML에서 참조되지 않는 파일 탐지

### 실행

```bash
npm run unused:check
```

### 결과

- 미참조 없음: exit 0
- 미참조 있음: 목록 출력 후 exit 1

### 한계

- 정적 문자열 기반 — 런타임 경로 조합·동적 URL은 오탐/미탐 가능

---

## 8) 번들 분석 리포트 (`bundle:analyze`)

### 목적

- Vite prod 빌드 + `rollup-plugin-visualizer` 리포트 생성

### 실행

```bash
npm run bundle:analyze
```

### 산출물

- `bundle-stats/stats.html`
- `bundle-stats/stats.raw.json`

> `ANALYZE=1`일 때만 visualizer 플러그인이 활성화됩니다.

---

## 9) baseline 갱신 (`bundle:baseline`)

### 목적

- `stats.raw.json` → `baseline.raw.json` 복사 (비교 기준점)

### 실행

```bash
npm run bundle:baseline
```

---

## 10) baseline 대비 비교 (`bundle:compare`)

### 목적

- baseline vs current 총량 비교, 회귀(급증) 감지

### 실행

```bash
npm run bundle:compare
```

### 기본 임계치

- warn: +256KB 이상
- fail: +1024KB 이상 → exit 1

### 옵션

```bash
npx tsx src/scripts/bundle-compare.ts --warn-kb 128 --fail-kb 512
```

---

## 11) 번들 체크 원커맨드 (`bundle:check`) ⭐ 권장

### 목적

`bundle:analyze` → (baseline 없으면 생성) → (있으면 compare) 를 한 번에 실행

### 실행

```bash
npm run bundle:check
```

---

## CI 추천 조합

```bash
npm run unused:check
npm run bundle:check
npm run mock:test
```

---

## 제거된 스크립트 (참고)

| 항목 | 사유 |
| --- | --- |
| `keyword:del` | OpenAPI 생성 일회성 수정용 — 대상 패턴(`reqDto: {,`)이 더 이상 없음 |
| `generate-api-layer/repro-*.mts` | interface 병합 디버그용 임시 스크립트 |
