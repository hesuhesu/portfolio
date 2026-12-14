# 🚀 API, Interface & Hook Generator

OpenAPI 명세를 기반으로 **프론트엔드 API 레이어, 인터페이스, React Hook**을 자동
생성하는 스크립트입니다.

API 정의를 분석하여 카테고리별로 TypeScript 파일을 생성하고,  
React Query 기반의 Hook까지 함께 생성하여 **빠른 개발과 유지보수**를 돕습니다.

---

## ✨ Features

- 📦 API 함수 자동 생성 (Axios 기반)
- 🧩 TypeScript Interface 자동 생성
- ⚛️ React Query Hook 자동 생성
- 🏷️ Tag 기반 파일 분리
- 📂 구조화된 폴더 생성
- 🔒 타입 안정성 보장
- 🛠 multipart/form-data 대응
- 📥 Blob 응답 자동 처리

---

## 📌 Overview

이 스크립트는 다음과 같은 흐름으로 동작합니다:

1. OpenAPI 명세(JSON)를 읽어옵니다.
2. API 엔드포인트를 분석하고 Tag 기준으로 분류합니다.
3. 각 카테고리별로:
   - API 호출 함수 생성
   - Request / Response 인터페이스 생성
   - React Query Hook 생성
4. 생성된 코드를 파일로 출력합니다.

---

## ⚠️ Note

> 이 스크립트는 **완벽한 자동화 도구가 아닙니다.**

- 빠른 개발을 위한 **간결한 구조**를 지향합니다.
- 일부 케이스에서는 **수동 수정이 필요할 수 있습니다.**

---

## 📁 Directory Structure

```bash
src/
 ├─ apis/
 │   └─ util/
 │        └─ blob.ts # 필요한 Blob 처리 유틸
 │
 ├─ test/
 │   └─ interfaces/        # 커스텀 생성 결과 (API / interface / hooks)
 │   └─ hooks/
 │   └─ apis/
 │   └─ mocks/
 │
 └─ scripts/
     └─ generate-api-layer.ts
```

## 🛠 Installation

필요한 패키지를 설치합니다:

```bash
npm install dotenv
npm install -D @types/dotenv
npm install -D @types/node
npm install -D tsx
npm install openapi-types
npm install --save-dev @types/qs
npm install -D @openapitools/openapi-generator-cli
```

## ⚙️ Setup

## 1. .env 파일 내 SPEC_URL 설정(경로 및 명령어는 필요에 따라 조정)

```env
SPEC_URL=http://localhost:8081/straumann/v3/api-docs
```

👉 프로젝트에 맞게 변경

## 2. package.json 설정(경로 및 명령어는 필요에 따라 조정)

```bash
{
  "scripts": {
    "api:generate": "openapi-generator-cli generate -i http://localhost:8081/straumann/v3/api-docs -g typescript-axios -o src/apis/generated",
    "api:fetch": "tsx src/scripts/generate-api-layer.ts"
  }
}
```

## 3. .gitignore 설정

자동 생성 파일은 Git에서 제외:

```
/src/test/
```

## 📦 Usage

```bash
npm run api:generate      # 커스텀 API / Hook 생성
```

## 🔧 Blob Utility (필수)

- src/apis/util/blob.ts

```ts
export async function handleBlob(res: any): Promise<Blob> {
  const contentType = res.headers?.['content-type'];

  if (contentType?.includes('application/json')) {
    const text = await res.data.text();
    throw JSON.parse(text);
  }

  return res.data;
}
```

👉 파일 다운로드 / Excel / PDF 대응 시 필요
