# docs.bat / bat-kit 사용 매뉴얼

문서·WAR·Git 도구는 **`bat-kit/`** 에 통합되어 있습니다.  
진입점: **`bat-kit\kit.bat`** (또는 `bat-kit\docs.bat`)

## 실행

```bat
bat-kit\kit.bat
bat-kit\docs.bat A
```

## 설정 (`project.config.json`)

| 필드 | 설명 |
| --- | --- |
| `projectName` | 문서 제목 |
| `outDir` | 출력 폴더 (기본 `산출물`) |
| `frontendDir` / `backendDir` | (선택) 자동 탐지 |
| `specUrl` | OpenAPI 명세 URL |
| `deployDir` / `frontendBuildScript` | WAR 빌드용 |

### ERD / 테이블 (`providers[erd|table].options`)

| 옵션 | 설명 | 기본값 |
| --- | --- | --- |
| `schemaSource` | `auto` · `mariadb` · `postgres` · `mybatis` | `auto` |

`auto`: `application-local.yml` JDBC → MariaDB/PostgreSQL `information_schema` → 실패 시 MyBatis 역추론

## docs.bat 메뉴

| 선택 | 포함 문서 |
| --- | --- |
| **A** | API, ERD, 테이블, stack, error, portal |
| **B** | A + tech (CODEBASE-GUIDE, 규칙 문서) |

## CLI

```bash
cd bat-kit
npm run docs -- --providers erd,table --out ../산출물
npm run docs:discover
```

## 서버 필요 여부

| Provider | 필요 |
| --- | --- |
| API | `specUrl` (백엔드 실행) |
| ERD, TABLE | DB 접근 가능 시 MariaDB/PostgreSQL |
| stack, error, portal | 불필요 |
