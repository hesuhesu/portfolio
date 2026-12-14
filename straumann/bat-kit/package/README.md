# @g9soft/doc-gen

`bat-kit/package` 에 포함된 문서 생성 엔진입니다.  
단독으로 쓰지 않고 `bat-kit` 폴더와 함께 이식합니다.

프론트엔드 `package.json` 에 의존성을 넣지 않습니다. OpenAPI URL 은 `doc-generation.config.json` 의 `specUrl` 에 설정합니다.

## CLI

```bash
doc-gen --providers all --project-root ..
doc-gen --discover
doc-gen init --project-root ..
```

## 설정 탐색 순서

1. `{projectRoot}/bat-kit/doc-generation.config.json`
2. `{projectRoot}/doc-generation.config.json` (하위 호환)

## 개발

```bash
cd bat-kit/package
npm install
npm run build
```
