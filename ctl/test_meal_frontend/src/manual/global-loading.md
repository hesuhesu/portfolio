# GlobalLoading 사용 메뉴얼

React Query fetch/mutation + 수동 플래그로 **전역 스피너**를 띄우는 방식입니다.

---

## 1. 구조

```
GlobalLoading
  ├─ useIsFetching (meta.showSpinner !== false)
  ├─ useIsMutating (meta.showSpinner !== false)
  └─ globalLoadingAtom (수동 on/off)
```

`App.tsx`에 `<GlobalLoading />`을 `ModalHost`와 같이 마운트합니다.

---

## 2. 자동 스피너 (React Query)

기본적으로 **모든 query·mutation**이 진행 중이면 스피너가 표시됩니다.

### 스피너 끄기

무한 스크롤·백그라운드 refetch 등 **조용한 요청**에는 meta로 제외합니다.

```tsx
useQuery({
  queryKey: ['list', params],
  queryFn: fetchList,
  meta: { showSpinner: false },
});

useMutation({
  mutationFn: saveApi,
  meta: { showSpinner: false },
});
```

스크롤 테이블 2페이지 이후, ag-grid infinite `getRows` 등에서 자주 사용합니다.

```tsx
// 예: 첫 페이지만 스피너
queryClient.fetchQuery({
  queryKey: [...],
  queryFn: ...,
  meta: { showSpinner: page === 1 },
});
```

---

## 3. 수동 스피너 (`globalLoadingAtom`)

React Query 밖 작업(대용량 클라이언트 처리 등)용입니다.

```tsx
import { useSetAtom } from 'jotai';
import { globalLoadingAtom } from '@/common/state';

const setGlobalLoading = useSetAtom(globalLoadingAtom);

const runHeavyJob = async () => {
  setGlobalLoading(true);
  try {
    await doWork();
  } finally {
    setGlobalLoading(false);
  }
};
```

---

## 4. UX 동작

| 항목 | 값 |
|------|-----|
| 최소 표시 시간 | 300ms (`MIN_DISPLAY_MS`) — 깜빡임 방지 |
| UI | `Spinner` fullscreen |

---

## 5. 관련 파일

```
common/
├── state/index.ts              ← globalLoadingAtom, isLoading_atom(레거시)
└── components/spinner/
    ├── GlobalLoading.tsx
    └── Spinner.tsx
App.tsx
```

---

## 6. convention 제안

| 상황 | showSpinner |
|------|-------------|
| 페이지 첫 로드 | `true` (기본) |
| infinite scroll 2+ 페이지 | `false` |
| 셀 인라인 저장 mutation | `false` 또는 `true` (팀 정책) |
| 파일 업로드 | `true` 또는 전용 UI |

generated hook에 `// meta: { showSpinner: false }` 주석만 있는 경우 — **필요 시 주석 해제**하고 queryKey·호출 패턴에 맞게 적용합니다.

---

## 7. 체크리스트

- [ ] `App.tsx`에 `<GlobalLoading />`
- [ ] 스크롤·폴링 API는 `meta.showSpinner: false` 검토
- [ ] 수동 작업은 `globalLoadingAtom` + `finally`로 해제
