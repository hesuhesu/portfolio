# v6 검증 결과
- 기존 RFP 선택 테스트: 6/6 PASS.
- 기존 Figma MCP 테스트: 5/5 PASS.
- v5 ZIP의 파일 전부 보존, v6 규칙/문서/설정/예제 추가.
- Phase1 실행 진입점, publishing/figma-analyzer/visual-qa, 공통 규칙에 FIGMA_STRICT 연결.
- Phase1 초기 캡처, 차이 선보고/승인, 재검증 및 승인 baseline 저장 명시.
- Phase3 baseline 비교 및 Phase2 디자인 보존 연결.
- 설치 명령은 Playwright 공식 설치/시각 비교 문서 확인 후 작성.
- 실제 대상 Figma/앱이 없으므로 브라우저 실행·화면 일치 검증은 수행하지 않음. 키트 검증과 프로젝트 UI PASS는 별개.
- Phase1 캡처 예제는 route/viewport/ready locator/fixture를 실제 대상에서 수정해야 실행 가능.
