# bat-kit

프로젝트 문서 자동 생성 키트입니다. **이 폴더 전체**를 다른 프로젝트에 복사해서 사용합니다.

프론트엔드 `package.json` 을 **수정하지 않습니다.** 모든 의존성은 `bat-kit/package/` 에만 둡니다.

## 폴더 구성

```
bat-kit/
├── README.md                      ← 이 파일
├── package.json                   ← npm 스크립트 (선택)
├── doc-generation.config.json     ← 프로젝트별 설정
├── doc-generation.config.example.json
├── doc-config-resolve.mjs         ← bat용 설정 읽기
├── docs.bat                       ← 실행 (권장)
├── generate-docs-manual.md        ← 상세 매뉴얼
└── package/                       ← @g9soft/doc-gen 엔진
```

## 새 프로젝트에 붙이기

```
my-project/
├── bat-kit/          ← 이 폴더 통째로 복사
├── my_frontend/
├── my_backend/
└── docs.bat              ← init 시 자동 생성 (선택)
```

### 1. 폴더 복사

`bat-kit/` 폴더를 프로젝트 루트에 붙여넣습니다.

### 2. 설정

`doc-generation.config.json` 수정:

```json
{
  "projectName": "MyProject",
  "outDir": "산출물"
}
```

`frontendDir` / `backendDir` 는 생략 가능합니다 (실행 시 자동 탐지).

### 3. 엔진 설치 (최초 1회)

```bash
cd bat-kit/package
npm install
npm run build
```

`docs.bat` 은 `node_modules` 가 없으면 위 과정을 자동 실행합니다.

### 4. 실행

```bat
bat-kit\docs.bat
```

또는:

```bash
cd bat-kit
npm run docs
```

OpenAPI는 `doc-generation.config.json` 의 **`specUrl`** 로 가져옵니다 (프론트 `.env` 미사용).

자동 초기화:

```bash
cd bat-kit
npm run init
```

## 산출물

설정의 `outDir`(기본 `산출물`) 기준으로 **프로젝트 루트**에 생성됩니다.

```
my-project/
├── bat-kit/
└── 산출물/
    ├── index.html           ← 문서 포털
    ├── api-spec.md / .html
    └── ...
```

## 엔진 상세

`package/README.md` 참고
