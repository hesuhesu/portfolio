# 🚀 API Layer Generator 실무 매뉴얼

> 대상 스크립트: `src/scripts/generate-api-layer.ts`  
> 이 문서는 **현재 구현 코드 기준**으로 작성되었습니다.  
> HTML 통합 매뉴얼: `npm run scripts:manual` → `src/scripts/scripts-manual.html`

---

## 1) 이 스크립트로 무엇을 해결하나?

OpenAPI 명세를 읽어 프론트에서 반복적으로 작성하던 API 계층을 자동 생성합니다.

**출력 위치 (staging):** 생성기는 태그별 API·interface·hook·mock을 `src/test` 아래에 씁니다.

- `src/test/apis/*` : Axios 호출 함수 (생성·검토용)
- `src/test/interfaces/*` : 요청/응답 타입 + `defaultXXX` 객체
- `src/test/hooks/*` : React Query Hook (`useQuery`, `useMutation`)
- `src/test/mocks/*` : MSW mock data / handlers / worker

**공유 인프라 (`src/apis`):** 스크립트·diff·운영/스테이징이 함께 참조

- `src/apis/current-api.json` — 최신 OpenAPI 스냅샷
- `src/apis/util/blob.ts` — blob 응답 처리 (`src/test/apis` 생성 코드도 여기 import)

**운영 코드:** `src/apis/{Tag}.ts` 등 — diff 검토 후 수동 반영 (또는 promote 스크립트)

경로 상수·설계 코멘트: `src/scripts/generate-api-layer/outputPaths.ts`

추가로 생성 직후 다음을 자동 실행합니다.

1. Prettier 포맷
2. ESLint `--fix`

즉, 생성 후 바로 커밋 가능한 형태로 맞추는 것을 목표로 합니다.

---

## 2) 실행 전 준비

### 2-1. 필수 환경 변수

`.env`(또는 실행 환경)에 반드시 아래를 설정합니다.

```env
SPEC_URL=https://your-domain/v3/api-docs
```

`SPEC_URL`이 비어 있으면 스크립트는 즉시 종료됩니다.

### 2-2. package.json 스크립트

프로젝트에는 아래 스크립트가 등록되어 있어야 합니다.

```json
{
  "scripts": {
    "api:gen": "tsx src/scripts/generate-api-layer.ts",
    "api:check": "tsx src/scripts/check-api-diff.ts"
  }
}
```

### 2-3. 권장 의존성

실제 코드 기준 주요 의존성:

- 런타임/빌드: `dotenv`, `openapi-types`, `prettier`, `eslint`, `qs`, `msw`,
  `tsx`
- 타입: `@types/node`, `@types/qs` 등

---

## 3) 생성 결과물 구조

### Staging (기본 — `npm run api:gen` 신규 생성)

```text
src/
 ├─ apis/
 │   ├─ util/blob.ts          ← 공유 (생성기·운영·diff)
 │   └─ current-api.json      ← OpenAPI 스냅샷
 │
 └─ test/                     ← 생성·검토용 (promote 전)
     ├─ apis/{Tag}.ts
     ├─ interfaces/{Tag}.ts
     ├─ hooks/{Tag}/use*.ts
     └─ mocks/
         ├─ data/
         ├─ handlers/
         └─ worker.ts
```

### Production (대화형 `2` 또는 `API_GEN_MODE=production`)

```text
src/
 ├─ apis/{Tag}.ts
 ├─ interfaces/{Tag}.ts
 ├─ hooks/{Tag}/use*.ts
 └─ mocks/...
```

> **워크플로:** staging(`src/test`)에서 diff·검토 후 운영(`src/apis` 등)에 반영.  
> import 경로는 staging·운영 동일 — promote 시 import 수정 불필요 (`outputPaths.ts`).

### 파일별 역할

- `src/apis/current-api.json`  
  실행 시점 OpenAPI 응답 스냅샷입니다. 명세 변경 추적/디버깅에 사용합니다.

- `src/test/apis/{Tag}.ts`  
  endpoint별 API 함수 생성. multipart, 쿼리 직렬화, blob 응답 처리 포함.

- `src/test/interfaces/{Tag}.ts`  
  요청 타입(`...ApiForm`), GET 응답 타입(`...Form`), 기본값(`default...`) 생성.

- `src/test/hooks/{Tag}/use*.ts`  
  GET 및 `QUERY_ENDPOINTS`에 등록된 POST 조회 API는 `useQuery`, 나머지는
  `useMutation` 패턴으로 생성.

- `src/test/mocks/*`  
  OpenAPI 성공 응답(2xx)을 기준으로 mock 데이터를 생성하고 핸들러를 구성합니다.

---

## 4) 실행 모드 (대화형 / 비대화형)

### 4-1. 기본 실행

```bash
npm run api:gen
```

### 4-2. 대화형(TTY) 실행 흐름

터미널에서 직접 실행하면 아래 순서로 진행됩니다.

1. **생성 방식** 선택: `1` 신규 생성(`src/test`) / `2` 덮어쓰기(`src/apis`·`src/hooks`·`src/interfaces`)
2. **카테고리** 선택 (목록 마지막에 `전체` 옵션):
   - 쉼표 구분, 번호 또는 이름
   - 예: `1,3,User` — 일부만 갱신
   - 예: `5` 또는 `전체` — 마지막 번호(전체)로 모든 카테고리 갱신

### 4-3. 비대화형 실행 흐름

CI 또는 비TTY 환경에서는 **신규 생성(`src/test`)** 으로 동작합니다.

환경 변수로 강제 제어 가능:

```env
API_GEN_MODE=staging
# 또는 production (운영 경로 덮어쓰기)

API_GEN_ALL=y
API_GEN_TAGS=Auth,User,3
```

- `API_GEN_MODE=staging|new|test` → `src/test` 출력
- `API_GEN_MODE=production|overwrite` → `src/apis` 등 운영 경로 덮어쓰기
- `API_GEN_TAGS`가 있으면 태그 선택 생성 우선
- `API_GEN_ALL=y|yes`면 전체 생성
- `API_GEN_ALL=n|no`면 전체 생성을 강제 비활성(태그 지정 없으면 결과 없음 가능)

---

## 5) 환경 변수 상세

```env
# 필수
SPEC_URL=https://your-domain/v3/api-docs

# 선택: 지정한 prefix로 시작하는 API만 생성
API_GEN_PATH_PREFIX=/api

# 선택: deprecated=true 연산 제외
API_GEN_SKIP_DEPRECATED=true

# 선택: 비대화형 전체/선택 제어
API_GEN_MODE=staging
API_GEN_ALL=y
API_GEN_TAGS=Auth,User,3
```

### 5-1. 생성 제외 규칙

아래 중 하나라도 만족하면 해당 연산은 제외됩니다.

- `API_GEN_PATH_PREFIX`가 설정되어 있고 경로가 prefix로 시작하지 않음
- `API_GEN_SKIP_DEPRECATED=true`이고 연산의 `deprecated === true`
- 연산/경로에 확장필드 `x-hidden`, `x-internal`, `hidden`이 `true`

---

## 6) 생성 규칙 (중요)

### 6-1. Tag → 파일명 매핑

- 태그는 정규화 후 파일명으로 사용됩니다.
- 공백, 슬래시, 특수문자 등이 제거/치환됩니다.
- 결과: `src/test/apis/{Tag}.ts`, `src/test/interfaces/{Tag}.ts`, `src/test/hooks/{Tag}/...`

### 6-2. API 함수 생성 규칙

- 함수명은 `buildApiFunctionName(method, path)` 규칙으로 생성
- 시그니처: `data?: XxxApiForm`
- 반환:
  - 일반: `Promise<DefaultResType>`
  - Blob 대상: `Promise<Blob>`
- 에러 처리:
  - 일반: `throw err.response`
  - Blob: `throw handleBlob(err)`

### 6-3. Query 처리 규칙

- `GET` / `DELETE`는 `params`로 전달
- 배열 쿼리가 있으면 `qs` 사용
  - `arrayFormat: 'repeat'`
  - 예: `a=1&a=2`

### 6-4. Multipart 처리 규칙

- `multipart/form-data` 요청은 `FormData`로 자동 변환
- 배열/객체 필드를 순회하며 append
- 객체(파일/블롭 제외)는 JSON 문자열로 append

### 6-5. Path 파라미터 규칙

- URL 템플릿 `{id}`는 `${data?.id}` 형태로 치환
- 타입은 기본적으로 `string | number | null`

### 6-6. 인터페이스 생성 규칙

- 요청 타입: `XxxApiForm`
- GET·POST 조회(`QUERY_ENDPOINTS`) 응답 타입: `XxxForm`
- 중첩 객체/배열/`$ref`는 추가 interface를 생성하여 연결
- 순환 참조는 내부 방문 추적으로 무한 재귀를 방지

### 6-7. 타입 매핑 요약

- `integer | number`
  - request: `string`
  - response: `number`
- `boolean`
  - request: `boolean | string`
  - response: `boolean`
- `string`: `string`
- `array`: `T[]`
- `object`: `Record<string, any>` (단, 속성 구조가 있으면 interface 확장)
- `format: binary`: `File | null`
- `type: file`: `File | Blob | null`

### 6-8. default 객체 생성 규칙

`defaultXxxApiForm` 생성 시 필드 기본값:

- string/number/integer: `''`
- boolean: `false`
- array: `[]`
- object/ref: 중첩 객체로 재귀 생성
- file/binary: `null`

또한 기존 파일이 있을 경우 `defaultXxx` 값은 병합됩니다.

- 이전 값이 `'' | null | [] | {}`가 아닌 경우 우선 보존
- 명세에서 사라진 키는 신코드 기준으로 정리

---

## 7) Hook 생성 규칙

### 7-1. Query Hook (GET + POST 조회)

대상:

- 모든 `GET`
- `QUERY_ENDPOINTS`에 등록된 POST (감정분석·지수분석·대시보드·카테고리분석 등
  body 조회 API)

생성 패턴:

- `useQuery` 사용
- `queryKey: [fnName, data]`
- `enabled`: required query/path 파라미터가 있으면 조건식 생성, body-only POST는
  `!!data`
- `select`: `data?.data?.result ?? []`
- 응답 interface `XxxForm` 함께 생성 (6-6 참고)

> POST 조회 API 추가 시 `generate-api-layer.ts`의 `QUERY_ENDPOINTS`에
> `{ method: 'post', url: '...' }` 를 등록하세요. Blob 다운로드(엑셀 등)는
> `BLOB_ENDPOINTS` / `useMutation` 쪽을 유지합니다.

### 7-2. Mutation Hook (POST/PUT/PATCH/DELETE, POST 조회 제외)

- `useMutation` 사용
- 성공 시 `useModal`로 메시지 노출
- 실패 시 `err?.data?.message` 표시
- 공통 네비게이션 훅(`useGoToNavigation`) 의존

> 생성된 훅은 프로젝트 공통 훅/모달 정책에 맞춰 필요한 부분 커스터마이즈
> 가능합니다.

---

## 8) Blob 응답 처리

하드코딩된 Blob 대상 엔드포인트:

- `GET /api/example/manual`
- `POST /api/example/export`

동작:

1. API 호출 시 `responseType: 'blob'`
2. `handleBlob` 유틸로 실제 Blob/JSON 오류 응답 분기

`src/apis/util/blob.ts`가 없으면 자동 생성됩니다. `src/test/apis` 생성 파일은 운영과 동일하게 \`./util/blob\`를 import 합니다 (test/apis/util 에도 동일 파일 생성).

---

## 9) Mock 생성 규칙 (MSW)

### 9-1. 데이터 소스

- 각 endpoint의 성공 응답(2xx) schema를 추출
- `result`가 있으면 `result` 기준으로 mock 생성
- `oneOf`/`anyOf`는 첫 번째 스키마 우선
- `allOf`는 객체 병합

### 9-2. 파일 생성

- `src/test/mocks/data/{method}-{sanitized-path}.json`
- `src/test/mocks/handlers/{Tag}.ts`
- `src/test/mocks/worker.ts`

### 9-3. 핸들러 생성 규칙

- 경로 `{id}` → `:id` 형태로 MSW 라우트 변환
- 성공 코드가 `204`면 `new HttpResponse(null, { status: 204 })`
- 그 외는 `HttpResponse.json(data, { status })`

### 9-4. 전체 생성 시 주의

전체 갱신(`regenerateAll`)일 때는 `src/test/mocks`를 먼저 삭제 후 재생성합니다.

---

## 10) `@preserve` 동작 원리

### 10-1. API 파일 (`src/test/apis/*`)

- `@preserve-start` ~ `@preserve-end` 블록은 재생성 시 교체되지 않고 유지됩니다.
- 함수명 기준으로 블록을 매칭해 치환합니다.

### 10-2. Hook 파일 (`src/test/hooks/*`)

- preserve 블록이 있으면 기존 블록 내용을 우선 보존합니다.
- 새 템플릿에 preserve 블록이 사라지면 기존 파일 전체를 유지하는 안전 로직이
  있습니다.

### 10-3. Interface 파일 (`src/test/interfaces/*`)

- 응답 `...Form` 과 **참조 중첩 interface** 는 부모 바로 아래에 붙여 출력합니다.
  (`GetCompanyForm` → `GetCompanyFormContents` → `GetCompanyFormContentsCreatedBy` 등)
- `@preserve` 로 `export interface` + `export const defaultXxx` 를 **한 블록**으로 감싸면,
  재생성 시 해당 구간 전체가 치환되고 **블록 밖 중복 export 는 제거**됩니다.
- preserve 안에 있는 `defaultXxx` 는 **필드 병합 대상에서 제외**됩니다.
- preserve 밖 `defaultXxx` 만 `API_GEN_PRESERVE_DEFAULTS` 로 필드 단위 병합됩니다.

---

## 11) 포맷/린트 처리 방식

생성 종료 후 자동으로 실행됩니다.

1. `prettier.resolveConfig(projectRoot)`를 읽어 포맷
2. `npx eslint ... --fix` 수행

실패 시 스크립트는 경고 로그를 남기며 종료할 수 있습니다. 최종 검증은
`npm run lint`로 확인하세요.

---

## 12) 운영 권장 워크플로우

1. OpenAPI 변경 반영
2. `npm run api:gen`
3. `npm run api:check`
4. `npm run lint` / 타입체크
5. 실제 화면에서 생성 Hook 호출부 점검
6. 필요한 함수에만 `@preserve`로 커스터마이즈 고정

---

## 13) `.gitignore` 권장

팀 정책에 따라 다르지만, 일반적으로 아래는 제외 후보입니다.

```gitignore
/src/apis/current-api.json
/src/test/mocks/
```

> `apis/interfaces/hooks`를 저장소에 커밋할지 여부는 팀 규칙을 따르세요.

---

## 14) 문제 해결 (Troubleshooting)

### Q1. `SPEC_URL 환경변수가 설정되지 않았습니다.`

- `.env` 또는 실행 환경에 `SPEC_URL` 누락
- 로컬/CI 환경변수 주입 경로 확인

### Q2. OpenAPI fetch 실패

- 네트워크/DNS/SSL 이슈
- 사내망 프록시/방화벽 확인
- 브라우저에서 명세 URL 직접 접근 가능한지 확인

### Q3. 태그를 입력했는데 생성이 안 됨

- 정규화된 태그명과 불일치 가능
- 번호 입력으로 재시도
- 콘솔 warning(`알 수 없는 카테고리`) 확인

### Q4. 배열 쿼리가 서버에서 다르게 해석됨

- 현재 직렬화 방식은 `repeat` (`a=1&a=2`) 고정
- 서버 요구가 다르면 API 함수 preserve로 개별 조정

### Q5. 생성 후 import 에러 발생

- 스키마 변경으로 타입 참조가 달라졌을 수 있음
- `npm run api:gen` 재실행 후 `npm run lint`로 정리

### Q6. default 객체가 내가 기대한 값과 다름

- 병합 로직은 “빈 기본값”이 아닌 이전 값 중심으로 보존
- 복잡한 경우 interface 파일에서 default 객체를 수동 수정하고 유지

---

## 15) 커스터마이즈 포인트 정리

실무에서 자주 수정하는 곳:

- Blob 대상 엔드포인트 목록: `BLOB_ENDPOINTS`
- POST 조회(useQuery) 대상: `QUERY_ENDPOINTS`
- 응답 select 기본값: `buildGetHookCode`의 `select`
- Mutation 성공/실패 UX: `buildMutationHookCode`
- 타입 매핑 정책: `mapType`
- default 객체 정책: `buildDefaultValue`, `buildDefaultObject`
- 생성 필터 정책: `shouldIncludeOperation`

---

## 16) 마지막 체크리스트

- [ ] `SPEC_URL` 유효 확인
- [ ] 필요한 환경 변수(`API_GEN_*`) 설정
- [ ] `npm run api:gen` 실행
- [ ] `npm run api:check` 결과 확인
- [ ] lint/typecheck 통과
- [ ] preserve 필요한 함수만 선별 적용

이 체크리스트까지 통과하면, 생성물 품질과 유지보수성이 크게 안정됩니다.
