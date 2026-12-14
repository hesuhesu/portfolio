# 하나히어링 (hanahearing)

Claude/Cursor용 **레포 척추** 요약이다. 상위 정보는 각 하위 프로젝트의 `CLAUDE.md` 에서 상세히 다룬다.

## 에이전트에게 (컨텍스트·조사)

에이전트는 **만능이 아니다.** 컨텍스트 용량은 항상 쪼들린다.

넓은 범위의 **조사·분석·코드베이스 탐색**은 메인 대화에 검색 결과·파일 덤프를 과하게 끌어오지 말고, **서브에이전트**(Cursor의 Task 등 탐색·전용 에이전트)로 위임한다. 서브에이전트가 돌려준 **요약·결론·필요한 경로만** 메인 세션에 남기고, 원문 전체를 길게 붙여 넣지 않는다.

## 프로젝트별 CLAUDE.md

각 하위 프로젝트마다 독립된 `CLAUDE.md` 가 있어 해당 스택 특화된 정보를 제공한다.

| 프로젝트    | 경로                                                             | 주요 내용                                     |
| ----------- | ---------------------------------------------------------------- | --------------------------------------------- |
| 프론트엔드  | [hanahearing_frontend/CLAUDE.md](hanahearing_frontend/CLAUDE.md) | React, TypeScript, Jotai, React Query         |
| 백엔드      | [hanahearing_backend/CLAUDE.md](hanahearing_backend/CLAUDE.md)   | Spring Boot, Java 21, MyBatis, Swagger        |
| 모바일 앱   | [hanahearing_mobile/CLAUDE.md](hanahearing_mobile/CLAUDE.md)     | RN WebView + 모바일 전용 Spring Boot (`mo_*`) |
| callManager | [callManager/CLAUDE.md](callManager/CLAUDE.md)                   | WinForms, ASP.NET Core, COM Interop, SignalR  |

## 레포 구조

| 경로                    | 스택                                 | 비고                                             |
| ----------------------- | ------------------------------------ | ------------------------------------------------ |
| `hanahearing_backend/`  | Spring Boot 3.x, Maven, **Java 21**  | [CLAUDE.md](hanahearing_backend/CLAUDE.md) 참조  |
| `hanahearing_frontend/` | React (CRA), TypeScript, env-cmd     | [CLAUDE.md](hanahearing_frontend/CLAUDE.md) 참조 |
| `hanahearing_mobile/`   | RN 0.85 + `backend/` Spring Boot 3.5 | [CLAUDE.md](hanahearing_mobile/CLAUDE.md) 참조   |
| `callManager/`          | WinForms + ASP.NET Core + COM        | [CLAUDE.md](callManager/CLAUDE.md) 참조          |

규칙 인덱스 (전체 목록): [`.cursor/rules/rules-index.mdc`](.cursor/rules/rules-index.mdc)

도메인 규칙을 순차로 다듬을 때는 같은 파일의 **「도메인 규칙 갱신 우선순위」** 절을 따른다.

## 프론트엔드 (`hanahearing_frontend/`)

세부 명령어는 [hanahearing_frontend/CLAUDE.md](hanahearing_frontend/CLAUDE.md) 를 참조하세요.

```bash
cd hanahearing_frontend
npm run start:local   # .env.local
npm run start:dev     # .env.dev
npm run build:dev     # .env.dev 빌드
npm run build:prod    # 운영 빌드
npm test              # 테스트 실행
npm run prettier:check # 코드 포맷 체크
```

## 백엔드 (`hanahearing_backend/`)

세부 명령어는 [hanahearing_backend/CLAUDE.md](hanahearing_backend/CLAUDE.md) 를 참조하세요.

```bash
cd hanahearing_backend
./mvnw test                 # 테스트 실행
./mvnw spring-boot:run      # 기본 profile: local
./mvnw spring-boot:run -Pdev   # 개발 환경
```

Swagger UI: `http://localhost:9137/hanahearing/swagger-ui.html`

## 모바일 앱 (`hanahearing_mobile/`)

세부 명령어는 [hanahearing_mobile/CLAUDE.md](hanahearing_mobile/CLAUDE.md) 를 참조하세요.

```bash
cd hanahearing_mobile
npm run android:dev:debug

cd hanahearing_mobile/backend
./mvnw spring-boot:run -Dspring-boot.run.profiles=local
```

도메인 규칙: [`.cursor/rules/mobile/`](.cursor/rules/mobile/) (예: [`point/guide.mdc`](.cursor/rules/mobile/point/guide.mdc))

## callManager (`callManager/`)

세부 명령어는 [callManager/CLAUDE.md](callManager/CLAUDE.md) 를 참조하세요. COM/Auto·녹음 캐치업 커서는 `%AppData%\CallManager\user-settings.json`, 자격증명은 같은 폴더 `credentials.dat`(DPAPI).

```bash
cd callManager
dotnet build callManager.sln
```

Swagger UI: `http://localhost:25000/swagger`

## Claude Code 규칙 (중복 안내)

팀 공유 규칙 일부는 [`.claude/rules/`](.claude/rules/)에도 있다. Cursor 쪽과 충돌 시 **이 레포의 `.cursor/rules/`를 우선**하고, 차이는 PR 로 맞춘다.

## 개인 로컬만 (`CLAUDE.local.md`)

경로·선호 스크립트 등 **비공유** 메모. 팀 온보딩 문구는 이 파일이 아니라 본 `CLAUDE.md`에만 쓴다.

## 세션 핸드오프 (3 줄 템플릿)

대형 레포는 세션마다 범위를 고정하고 끊길 때 아래를 붙여 다음 세션으로 넘긴다.

```
[Handoff] 브랜치/이슈:
이번에 한 일 (한 문장):
다음에 열 경로 또는 파일 (쉼표로 1~3 개):
금지/미완 (테스트 미실행, 터치 안 한 트리 등):
```

실행 원칙: 한 세션에 **주 목표 층위 하나**(레포 척추 / 앱 하나 / 도메인 하나 / 이슈 한 건). 나머지는 한 줄 메모만.
