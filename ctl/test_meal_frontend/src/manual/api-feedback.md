# API 피드백 (mutation / query) 메뉴얼

서버 응답 후 사용자에게 알리는 **공통 패턴** — 모달·토스트·로딩과의 조합입니다.

---

## 1. 레이어 구조

```
Component / Page
  └─ useMutation (generated hook 또는 페이지 hook)
        ├─ onSuccess → alertModal / invalidateQueries
        ├─ onError   → errorModal
        └─ meta.showSpinner → GlobalLoading
```

---

## 2. mutation 성공/실패 (권장)

### 단축 API (`useModal`)

```tsx
import { useModal } from '@/common/hooks/useModal';

const { alertModal, errorModal } = useModal();

return useMutation({
  mutationFn: saveApi,
  onSuccess: (res) => {
    alertModal(res?.data?.message ?? '저장되었습니다.');
    qc.invalidateQueries({ queryKey: ['project'] });
  },
  onError: (err: any) => {
    errorModal(err?.data?.message ?? '에러가 발생했습니다.');
  },
});
```

### depth (중첩 모달)

모달 **안**에서 호출하는 hook은 `depth` 파라미터를 받아 두 번째 인자로
전달합니다.

```tsx
export const usePutManageMember = (depth = 8) => {
  const { alertModal, errorModal } = useModal();

  return useMutation({
    onSuccess: (res) => alertModal(res?.data?.message ?? '', depth),
    onError: (err: any) =>
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth),
  });
};
```

폼 모달이 `depth: 1`이면 hook은 `usePutXxx(depth + 1)` 또는 `depth: 2`로
맞춥니다.

---

## 3. `handleModal`을 쓰는 경우

| 상황              | API                                              |
| ----------------- | ------------------------------------------------ |
| 확인/취소         | `handleModal({ type: 'select', callback })`      |
| 닫을 때 추가 동작 | `handleModal({ closeAction })`                   |
| 커스텀 ReactNode  | `handleModal({ type: '', contents: <Modal /> })` |

단순 성공/실패 문구만이면 **`alertModal` / `errorModal`** 로 충분합니다.

---

## 4. 에러 메시지 추출

ctl 백엔드 공통 응답:

```json
{ "code": "E...", "message": "...", "result": ... }
```

axios + react-query에서 흔한 형태:

```tsx
// err는 mutation onError 인자 (프로젝트별로 response 래핑 확인)
const message =
  err?.data?.message ?? err?.response?.data?.message ?? '에러가 발생했습니다.';

errorModal(message, depth);
```

특정 코드 분기(예: 중복 사용자)는 **페이지/모달**에서 처리하고, hook은 공통
메시지만 띄우는 패턴도 있습니다.

```tsx
onError: (error) => {
  if (error?.data?.code === 'E900004') {
    setValidationString(form.userId);
    return;
  }
  errorModal(error?.data?.message ?? '에러가 발생했습니다.', depth);
};
```

---

## 5. 코드 생성기 (`generate-api-layer`)

`npm run api:gen` mutation 템플릿 (요약):

```ts
export const usePutXxx = (depth: number = 8) => {
  const { alertModal, errorModal } = useModal();

  return useMutation({
    onSuccess: (res) => alertModal(res?.data?.message ?? '', depth),
    onError: (err: any) =>
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth),
  });
};
```

`@preserve` 블록 안에서 onSuccess에 `invalidateQueries`·`closeModal` 등을
추가합니다.  
상세: `src/scripts/generate-api-layer-manual.md`

---

## 6. 피드백 수단 선택

| 메시지 성격           | 수단                                       |
| --------------------- | ------------------------------------------ |
| 저장 완료 (목록 화면) | `alertModal` 또는 [Toast](./toast.md)      |
| 검증 실패·API 오류    | `errorModal`                               |
| 삭제 확인             | `handleModal` + `select`                   |
| 백그라운드 저장       | [Toast](./toast.md) + `showSpinner: false` |
| 긴 작업 중            | [GlobalLoading](./global-loading.md)       |

---

## 7. query 실패

generated query hook은 기본적으로 모달을 띄우지 않습니다.  
페이지에서 `isError` / `error`를 받아 처리하거나, ErrorBoundary·빈 상태 UI를
사용합니다.

---

## 8. 체크리스트

- [ ] 성공/실패 → `alertModal` / `errorModal` (depth 명시)
- [ ] 목록 갱신 → `invalidateQueries` in onSuccess
- [ ] 무한 스크롤 → `meta.showSpinner: false`
- [ ] 확인 필요 작업 → `handleModal` select
- [ ] 가벼운 완료 알림 → Toast 검토

---

## 9. 관련 문서

- [useModal.md](./useModal.md)
- [toast.md](./toast.md)
- [global-loading.md](./global-loading.md)
