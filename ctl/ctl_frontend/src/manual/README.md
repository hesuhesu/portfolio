# src/manual

프론트엔드 공통 기능·패턴을 **새 프로젝트에 이식**할 때 참고하는 문서 모음입니다.

| 문서 | 설명 |
|------|------|
| [useModal.md](./useModal.md) | 전역 모달 — 설치·API·depth·type별 사용법 |
| [format.md](./format.md) | 숫자 콤마·전화번호·마스킹·시간 (`common/utils/format.ts`) |
| [toast.md](./toast.md) | 전역 토스트 — 모달과 구분·설정 |
| [global-loading.md](./global-loading.md) | React Query 스피너·`meta.showSpinner` |
| [navigation.md](./navigation.md) | `useGoToNavigation`·`VITE_BASE_URL` |
| [api-feedback.md](./api-feedback.md) | mutation 성공/실패·`alertModal`/`errorModal` 패턴 |

코드 생성기 등 다른 매뉴얼은 `src/scripts/` 아래를 참고하세요.

| 문서 | 설명 |
|------|------|
| [README.md](../scripts/README.md) | scripts 전체 목록·npm 명령 |
| [generate-api-layer-manual.md](../scripts/generate-api-layer-manual.md) | API 생성기 상세 |
| [scripts-manual.html](../scripts/scripts-manual.html) | 위 MD 통합 HTML (`npm run scripts:manual`) |

## 공통 코드 위치

| 영역 | 경로 |
|------|------|
| 포맷 | `common/utils/format.ts` |
| 모달 | `common/hooks/useModal.ts`, `common/components/modal/` |
| 토스트·로딩 state | `common/state/index.ts` |
| 앱 셸 | `App.tsx` — `Toast`, `GlobalLoading`, `ModalHost` |
