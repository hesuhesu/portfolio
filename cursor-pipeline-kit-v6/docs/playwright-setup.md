# Playwright 설치 및 Agent 실행 가이드

## Windows / 기존 프론트엔드 프로젝트
프로젝트의 package.json이 있는 폴더에서 터미널로 실행한다. 기존 package manager와 lockfile을 유지한다. 아래는 npm 기준이며 pnpm/yarn이면 대응 명령을 사용한다. 최신 지원 환경은 공식 문서를 확인한다(2026-10-07: Node 22.x/24.x/26.x, Windows 11 이상 또는 WSL 등).

```bash
node --version
npm install -D @playwright/test
npx playwright install chromium
```
신규 초기화가 필요하면 `npm init playwright@latest`를 사용할 수 있다. 기존 설정이 있으면 초기화 대신 병합한다. Linux/CI에서 시스템 의존성이 필요한 경우 `npx playwright install --with-deps chromium`을 사용한다. 프로젝트가 지원하는 추가 브라우저만 설치한다.

## 설정 적용
기존 설정이 없을 때 templates/playwright/playwright.config.ts를 프로젝트 루트에 복사한다. package.merge.json의 scripts만 기존 package.json에 병합한다. 예제 테스트는 자동 복사하지 말고 원본 요구사항으로 실제 테스트를 작성한다. BASE_URL과 API_BASE_URL은 테스트 URL로 지정한다. 기본 URL은 편의 기본값이며 실제 서버가 자동 실행되지는 않는다. 필요하면 기존 dev 명령을 조사하고 Playwright webServer 설정을 병합하거나 별도 터미널에서 FE/BE를 실행한다.

PowerShell:
```powershell
$env:BASE_URL = 'http://localhost:5173'
$env:API_BASE_URL = 'http://localhost:8080'
npx playwright test --project=chromium
npx playwright show-report artifacts/playwright-report
```
macOS/Linux:
```bash
BASE_URL=http://localhost:5173 API_BASE_URL=http://localhost:8080 npx playwright test
```
`--headed`로 브라우저를 표시하고 `--ui`로 디버깅할 수 있다. CI는 기본 headless로 실행한다. 반복 실행은 같은 설치 버전을 lockfile로 재현한다. 브라우저 binary 오류면 설치된 Playwright 버전에 맞춰 `npx playwright install chromium`을 다시 실행한다.

## Cursor에서 직접 브라우저를 조작할 때(선택 MCP)
Test runner와 MCP는 별도다. runner는 재현 가능한 테스트/리포트, MCP는 Agent의 탐색·클릭·입력·스크린샷에 사용한다. runner만 있어도 Phase3 수행 가능하다.
`.cursor/mcp.json`의 기존 mcpServers와 figma-publishing을 보존하고 templates/playwright/mcp.merge.json의 playwright 항목만 병합한다. Cursor 재시작/서버 활성화 후 browser 도구가 표시되는지 확인한다. Windows에서 npx 실행 문제면 command를 npx.cmd로 바꾸거나 Node PATH를 확인한다. 연결 문제 시 runner로 가능한 테스트를 수행한다. MCP 도구 목록은 서버 버전에 따라 달라지므로 실제 노출 도구를 사용한다. 초기 설치 후 팀에서 검증한 MCP 버전으로 고정하는 것을 권장한다.

## 실행 요청 예시(Cursor Agent 채팅)
```text
/phase3 프로젝트=sample scope=users 메뉴=사용자관리 프론트=http://localhost:5173 백엔드=http://localhost:8080 Figma=<Frame URL>
```
명령 인식이 안 되면 `.cursor/commands/phase3.md와 .cursor/agents/phase3-executor.md를 읽고 요구사항기술서 기반으로 실제 검증 후 수정 목록을 보여주고 지금 수정할지 먼저 물어봐. 승인 항목만 수정·재검증해줘`라고 요청한다. 테스트 계정은 환경변수/로컬 비밀설정으로 제공한다. 요구사항 파일은 docs/rfp/에 넣으며 임의 API/로그인 값을 예제로 확정하지 않는다.

JUnit/Spring Test는 기존 backend 폴더에서 `./gradlew test`(Windows: `gradlew.bat test`) 또는 `./mvnw test`로 실행한다. 멀티모듈이면 실제 모듈 경로를 조사한다. Playwright 설치는 JUnit 설치/백엔드 실행을 대신하지 않는다.

공식 참고:
- https://playwright.dev/docs/intro
- https://playwright.dev/docs/api-testing
- https://playwright.dev/docs/test-snapshots
- https://github.com/microsoft/playwright-mcp

## v6 — Agent 필수 설치·실행 지시문 (Phase1 / Phase3)
> 검증 전에 기존 package manager, lockfile, Node 지원 버전, 로컬 @playwright/test와 브라우저 binary를 확인한다. Playwright가 설치되어 있지 않으면 프로젝트의 package.json이 있는 폴더에서 해당 package manager로 devDependency를 설치하고 필요한 브라우저를 설치한 다음 실제 검증을 실행한다. 기존 설치·설정은 재사용하며 package.json/config/MCP 전체를 덮어쓰지 않는다. 패키지만 있고 browser가 없으면 browser만 설치한다. 미설치를 이유로 즉시 검증을 생략하거나 PASS로 처리하지 않는다. 권한·네트워크·지원 환경 때문에 설치/실행이 실패하면 실제 명령·오류·재개 방법을 보고하고 해당 검증을 BLOCKED/NOT_RUN으로 기록한다.

npm 기준(필요한 항목만 실행):
```bash
npm ls @playwright/test --depth=0
npm install -D @playwright/test
npx playwright install chromium
npx playwright test --config=playwright.phase1.config.ts
```
pnpm: `pnpm add -D @playwright/test`, `pnpm exec playwright install chromium`, `pnpm exec playwright test --config=playwright.phase1.config.ts`.
yarn: `yarn add -D @playwright/test`, `yarn playwright install chromium`, `yarn playwright test --config=playwright.phase1.config.ts`.
Linux 시스템 의존성이 부족하면 환경 권한 범위에서 `npx playwright install --with-deps chromium`을 사용한다. 권한 실패를 숨기지 않는다. 기존 lockfile의 설치 버전은 불필요하게 최신으로 올리지 않는다.

Phase1: templates/playwright/phase1.config.ts를 기존 설정과 충돌하지 않게 playwright.phase1.config.ts로 적용하고 실제 화면에 맞춘 tests/visual/*.spec.ts를 작성한다. BASE_URL 및 ready locator/viewport는 대상 프로젝트에서 확인한다. 아래 캡처 예제는 자동 실행용 테스트가 아니라 작성 출발점이다. Phase3는 기존 E2E 설정을 사용한다. Playwright MCP 설치만으로 Test runner 설치나 테스트 실행이 완료된 것은 아니다.

Cursor 요청 예시:
```text
/phase1 프로젝트=sample scope=dashboard mode=existing Figma=<Frame URL>
Playwright가 없으면 기존 package manager로 설치하고 Chromium도 설치한 뒤 실행해줘.
Figma를 임의로 재설계하지 말고, 실제 캡처와 비교한 수정 목록을 먼저 보여줘.
지금 수정할지 물어보고 승인한 항목만 수정·재검증해줘.
```
