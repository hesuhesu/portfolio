# 적용 방법
설정 및 설치 방법은 ../../docs/playwright-setup.md 참고. 기존 설정을 덮어쓰지 말고 병합한다. 이 템플릿에는 범용 성공 테스트가 없다. phase3-executor가 실제 요구사항/계약을 읽고 tests/e2e/에 테스트를 생성한다. API 테스트는 process.env.API_BASE_URL로 request.newContext({baseURL: ...})를 만들고 finally에서 dispose한다. 인증·cleanup·응답 계약은 실제 프로젝트를 따른다. 산출물을 scope별 경로에 보존하고 보고서에서 연결한다.

Phase1 추가: phase1.config.ts 및 phase1-capture.example.ts. docs/phase1-visual-verification.md와 docs/playwright-setup.md 참조. 기존 E2E 설정과 별도 testDir로 실행한다.