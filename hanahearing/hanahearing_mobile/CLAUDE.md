# Hanahearing Mobile 개발 가이드

고객용 모바일 앱(RN WebView 셸 + 전용 Spring Boot API). 레포 척추는 루트 [`CLAUDE.md`](../CLAUDE.md), 모바일 도메인 규칙은 [`.cursor/rules/mobile/`](../.cursor/rules/mobile/) 참조.

## 구조

| 경로                | 역할                                                         |
| ------------------- | ------------------------------------------------------------ |
| `webview/`          | WebView 본문, RN↔웹 브릿지(`useBridgeHandler`), 네비·권한 훅 |
| `backend/`          | 모바일 전용 API (`com.hanahearing_mobile`)                   |
| 루트 (`App.tsx` 등) | React Native 0.85 네이티브 셸 (Android/iOS)                  |

## 기술 스택

| 영역        | 정본                                                                     |
| ----------- | ------------------------------------------------------------------------ |
| RN          | `package.json` — React 19, RN 0.85, WebView, react-navigation            |
| 백엔드      | `backend/pom.xml` — Spring Boot 3.5, Java 21, MyBatis 3.0.5, PostgreSQL  |
| DB          | 플랫폼과 **동일 DB** (`hanahearing`). 모바일 전용 테이블은 `mo_*` 접두사 |
| 스키마 문서 | [`backend/docs/mo-ema-erd.md`](backend/docs/mo-ema-erd.md)               |

## 실행

```bash
# RN — ENVFILE별 WebView 초기 URL
cd hanahearing_mobile
npm run android:local:debug  # .env.local (로컬 IP, gitignore)
npm run android:dev:debug    # .env.dev → did.redcube.pw
npm run android:prod:debug   # .env.prod → hanacare.app

# 백엔드 (local profile)
cd hanahearing_mobile/backend
./mvnw spring-boot:run -Dspring-boot.run.profiles=local
```

Swagger UI (local/dev): `http://localhost:9137/hanahearing/swagger-ui.html`

> **주의**: `application-local.yml`의 `server.port`가 메인 `hanahearing_backend`와 동일(9137)하다. 동시 기동 시 포트 충돌 — 로컬에서는 한쪽만 띄우거나 포트를 분리할 것.

### Windows Android release 빌드 (Ninja/CMake)

New Architecture + Nitro 모듈 Windows 빌드 시 흔한 오류:

```
ninja: error: mkdir(...): No such file or directory
ninja: error: Stat(...): Filename longer than 260 characters
```

**원인**: Windows 260자 경로 제한. `:app` autolink CMake까지 합치면 `C:\Users\...\node_modules\...` 경로가 한계 초과.

**필수 (둘 중 하나)**:

1. **Win32 긴 경로 활성화** (권장) — 관리자 PowerShell:

```powershell
npm run android:enable-long-paths
# 재부팅 후
npm run android:prod:release:win
```

2. **프로젝트를 짧은 경로로 이동** — 예: `C:\hh\hanahearing_mobile`

**빌드**: `npm run android:prod:release:win` (preflight + ninja + 캐시정리 + release APK)

- CMake 산출물: `C:\o\` · APK: `android/app/build/outputs/apk/release/app-release.apk`

## 백엔드 패턴 (메인 백엔드 대비)

| 항목         | 모바일 백엔드                                                                                                                                           | 메인 `hanahearing_backend`                  |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| 패키지       | `com.hanahearing_mobile.{domain}`                                                                                                                       | `com.hanahearing.{domain}`                  |
| 계층         | Controller → Service → Mapper → DB (동일 목표)                                                                                                          | 동일                                        |
| Mapper XML   | `backend/src/main/resources/mapper/`                                                                                                                    | `mapper/{domain}/`                          |
| 마이그레이션 | **미도입** (현재 `ddl-auto: update` + 설계 문서)                                                                                                        | Flyway `db/migration/`                      |
| 응답 형식    | **성공**: DTO 직접 반환. **에러**: `CommonResponse` (`code`, `message`, `result?`)                                                                      | CommonResponse(`code`, `message`, `result`) |
| 인증         | JWT + `@AuthenticationPrincipal MobileAppPrincipal` — [`mobile/core/auth.mdc`](../.cursor/rules/mobile/core/auth.mdc)                                   | JWT + `@AuthenticationPrincipal User`       |
| 예외 코드    | `ExceptionCode` interface + `CommonExceptionCode` / `{Domain}ExceptionCode` — [`exception-guide.mdc`](../.cursor/rules/mobile/core/exception-guide.mdc) | 단일 `ExceptionCode` enum                   |

민감 정보(DB 비밀번호, JWT 키)는 각 `application-*.yml`에만 두고 이 문서에 적지 않는다.

## 도메인 현황 (2026-06)

| 도메인        | Java 패키지 | 규칙 문서                                                                                                                        | 상태                       |
| ------------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| 포인트·기프트 | `point/`    | [`.cursor/rules/mobile/point/guide.mdc`](../.cursor/rules/mobile/point/guide.mdc)                                                | API·Mapper·Service 구현 중 |
| EMA·앱코드    | `auth/`     | [`backend/docs/mo-ema-erd.md`](backend/docs/mo-ema-erd.md) ERD + [`mobile/core/auth.mdc`](../.cursor/rules/mobile/core/auth.mdc) | OTP 로그인·JWT             |

## 에이전트 작업 시

1. 모바일 백엔드 작업이면 `@hanahearing_mobile/CLAUDE.md` + [`mobile/core/exception-guide.mdc`](../.cursor/rules/mobile/core/exception-guide.mdc) + 해당 도메인 `guide.mdc`를 함께 참조.
2. `mo_*` 테이블·관계는 ERD 정본을 따른다. Java 도메인과 불일치 시 **ERD + 기존 도메인 클래스**를 우선 맞춘다.
3. 메인 백엔드 코드를 복붙하기 전에 **모바일 전용 API인지** 확인 (`hanahearing_mobile/backend` vs `hanahearing_backend`).

## 세션 핸드오프

```
[Handoff] 브랜치/이슈:
이번에 한 일 (한 문장):
다음에 열 경로 또는 파일 (쉼표로 1~3 개):
금지/미완 (테스트 미실행, 터치 안 한 트리 등):
```
