# bat-kit

문서 생성 · WAR 빌드 · Git push/MR 을 **한 폴더**에서 실행하는 통합 개발 키트입니다.

## 폴더 구성

```
bat-kit/
├── kit.bat                 ← 통합 메뉴 (권장)
├── frontend-kit.ps1        ← ctl_frontend 밀키트 (frontend-kit.bat)
├── project.config.json     ← 단일 설정
├── docs.bat / war.bat / git.bat
├── package/                ← doc-gen 엔진
└── git/                    ← Git 자동화 스크립트
```

## Frontend 밀키트 (`frontend-kit.bat`)

`ctl_frontend` 설정·공통 코드·scripts·publish 를 복사해 **새 프론트 프로젝트**를 생성합니다.

```bat
frontend-kit.bat
REM 또는
frontend-kit.bat myapp_frontend
```

| 항목 | 동작 |
| --- | --- |
| 복사 | `ctl_frontend` 전체 (node_modules·dist 제외) |
| 제외 | `src/apis`, `interfaces`, `hooks`, `mocks`, `backup`, `test` |
| pages | `login` + `NotFound` 만 유지 |
| Router | `publish` 유지 · `PrivateLayout` children 빈 배열 |
| env | `.env*` 값 비움 |
| 네이밍 | `package.json`, manual, scripts md/html, index.html 등 프로젝트명 치환 |

생성 위치: `ctl` 저장소 루트 아래 `{프로젝트명}/` (예: `myapp_frontend/`)

템플릿 오버레이: `bat-kit/templates/frontend/`

## 실행

```bat
bat-kit\kit.bat
```

| 메뉴 | 동작 |
| --- | --- |
| 1 / `docs` | API·ERD·테이블 정의서 등 문서 생성 |
| 2 / `war` | 프론트 빌드 → static 복사 → Maven WAR → deploy |
| 3 / `git` | commit → push → MR |
| 4 | 원격 브랜치 삭제 |

```bat
bat-kit\kit.bat docs A
bat-kit\kit.bat war
bat-kit\kit.bat git
```

## 설정 (`project.config.json`)

| 필드 | 용도 |
| --- | --- |
| `projectName` | 문서 제목 |
| `frontendDir` / `backendDir` | 경로 (자동 탐지 가능) |
| `deployDir` | WAR 복사 대상 (기본 `deploy`) |
| `frontendBuildScript` | npm 빌드 스크립트 (기본 `build:prod`) |
| `outDir` | 문서 출력 (기본 `산출물`) |
| `specUrl` | OpenAPI URL |
| `providers` | doc-gen provider 목록 |

## 이식

1. `bat-kit/` 폴더를 프로젝트 루트에 복사
2. `project.config.json` 수정
3. `bat-kit\kit.bat` 실행 (최초 1회 doc-gen 엔진 npm install 자동)

자세한 문서 생성 옵션: `generate-docs-manual.md`
