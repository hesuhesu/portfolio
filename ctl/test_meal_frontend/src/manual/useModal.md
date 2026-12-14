# useModal 사용 메뉴얼

전역 모달 시스템(`useModal`)을 **새 React 프로젝트에 이식**하거나, ctl 내에서
올바르게 사용하기 위한 가이드입니다.

---

## 1. 개요

| 항목      | 설명                                                             |
| --------- | ---------------------------------------------------------------- |
| 상태 관리 | Jotai atom (depth 1~10, 슬롯별 독립 상태)                        |
| 렌더      | `ModalHost`가 열린 depth마다 `CustomModal`을 z-index 순으로 쌓음 |
| 호출      | 어디서든 `useModal()` hook으로 열기/닫기                         |
| depth     | 중첩 모달용 레이어 번호. **호출부에서 직접 지정** (미지정 시 1)  |

```
[페이지 / 컴포넌트]  ── useModal() ──►  Jotai atom (depth 1~10)
                                              │
[App.tsx]  ── ModalHost ──────────────────────┘
                    │
                    └── CustomModal × N (열린 depth만)
```

---

## 2. 새 프로젝트 이식 — 필수 의존성

```json
{
  "dependencies": {
    "jotai": "^2.12.0",
    "react": "^18 || ^19",
    "react-dom": "^18 || ^19",
    "react-router-dom": "^7.0.0"
  }
}
```

- **Jotai Provider는 필수 아님** — 기본 스토어를 사용합니다.
- React Router는 `ModalHost`의 **라우트 변경 시 모달 전체 닫기**에 사용됩니다.
  Router 없이 쓰려면 해당 `useEffect`만 제거하면 됩니다.

---

## 3. 복사해야 할 파일 목록

아래 경로는 ctl `test_meal_frontend/src` 기준입니다. 새 프로젝트에서는 동일한 상대
구조를 권장합니다.

### 3.1 핵심 (필수)

| 파일                                         | 역할                                                            |
| -------------------------------------------- | --------------------------------------------------------------- |
| `common/hooks/useModal.ts`                   | hook 본체 (`handleModal`, `alertModal`, `errorModal`, 닫기 API) |
| `common/components/modal/ModalHost.tsx`      | 전역 모달 렌더 + body scroll lock + 라우트 변경 시 reset        |
| `common/components/modal/CustomModal.tsx`    | type별 UI (alert / select / 헤더 모달 / custom)                 |
| `common/components/modal/modalUtils.ts`      | 초기 state, `createModalState`, z-index, `MODAL_MAX_DEPTH`      |
| `common/components/modal/state/index.ts`     | depth 1~10 Jotai atom                                           |
| `common/components/modal/interface/index.ts` | `ModalStateType` 타입                                           |
| `common/components/basic/ModalBtn.tsx`       | alert/select 하단 버튼                                          |

### 3.2 스타일 (필수 — 클래스명 유지)

`CustomModal`이 참조하는 SCSS 클래스:

- `.modal_wrap`, `.modal_contents`, `.cm_mod`, `.alert_modal`,
  `.alert_modal_icon`
- `.modal_header`, `.modal_closed`, `.modal_body_preline`, `.modal_text`
- `.modal_btn`, `.modal_bottom_btns_wrap`

ctl에서는 `styles/common/global.scss` 등에 정의되어 있습니다.  
새 프로젝트에서는 **위 클래스명을 그대로** 가져오거나, `CustomModal`의
className을 프로젝트 스타일에 맞게 수정하세요.

### 3.3 환경 변수

`CustomModal` 헤더 닫기 아이콘:

```env
VITE_BASE_URL=/          # public base path (끝 슬래시 없이도 동작)
```

아이콘 경로: `${VITE_BASE_URL}/assets/icons/modal_closed.svg`

---

## 4. 앱 셸 연결 (필수 세팅)

### 4.1 App 루트에 `ModalHost` 마운트

`ModalHost`는 **라우트 `<Outlet />`과 형제**로 두는 것을 권장합니다.  
모든 페이지 위에 모달이 뜨도록 앱 최상단(또는 공통 Layout)에 한 번만 렌더합니다.

```tsx
// App.tsx 예시
import { ModalHost } from './common/components/modal/ModalHost';

export default function App() {
  return (
    <>
      <ModalHost />
      <Outlet /> {/* 또는 children */}
    </>
  );
}
```

ctl 실제 코드:

```tsx
// src/App.tsx
<QueryClientProvider client={queryClient}>
  <Toast />
  <GlobalLoading />
  <ModalHost />
  <Outlet />
</QueryClientProvider>
```

### 4.2 라우터 구조

`ModalHost`는 `useLocation()`으로 pathname 변경을 감지해 `resetAllModals()`를
호출합니다.  
`App`이 `createBrowserRouter`의 **부모 element**여야 합니다.

```tsx
// RouterConfig.tsx 패턴
{
  path: '/',
  element: <App />,
  children: [ /* 페이지 라우트 */ ],
}
```

---

## 5. useModal API

```tsx
import { useModal } from '@/common/hooks/useModal';

const {
  handleModal, // 범용 — select, custom, 헤더 모달 등
  alertModal, // 단순 알림 (type: 'alert') — window.alert 와 구분
  errorModal, // 에러 알림 (type: 'error')
  closeModal, // 지정 depth만 닫기 (하위 depth 유지)
  resetModal, // 지정 depth부터 하위 depth 전부 닫기
  resetAllModals, // depth 1부터 전부 닫기
  modalState, // depth 1 atom 값 (필요 시)
  modalStates, // depth 1~10 배열
} = useModal();
```

---

## 6. 호출 방식 — 언제 무엇을 쓸까

### 6.1 `alertModal` / `errorModal` (권장 — 단순 알림)

가장 자주 쓰는 패턴. **`isOpen`, `type` 생략.** 두 번째 인자는 **depth 숫자만**
(미지정 시 1).

```tsx
const { alertModal, errorModal } = useModal();

alertModal('저장이 완료되었습니다.');
errorModal('파일을 업로드 해주세요.');

// 부모 모달(depth 1) 위에 에러
errorModal('에러가 발생했습니다.', 2);

// 줄바꿈
errorModal('필수 항목을\n입력해 주세요.');
```

| API          | type    | 시그니처        | 용도           |
| ------------ | ------- | --------------- | -------------- |
| `alertModal` | `alert` | `(msg, depth?)` | 성공·안내      |
| `errorModal` | `error` | `(msg, depth?)` | 실패·검증 오류 |

닫을 때 `closeAction` 등 추가 옵션이 필요하면 `handleModal`을 사용합니다.

### 6.2 `handleModal` (select · 커스텀 · 헤더 모달)

확인/취소 분기(`callback`)나 ReactNode 콘텐츠가 필요할 때 사용합니다.

```tsx
const { handleModal } = useModal();

// 확인/취소 (select)
handleModal({
  isOpen: true,
  contents: '삭제하시겠습니까?',
  type: 'select',
  depth: 1,
  callback: () => deleteItem(),
});

// 헤더 + 본문 모달 (type: '' — 빈 문자열)
handleModal({
  isOpen: true,
  title: '사용자 수정',
  className: 'user_modal',
  contents: <ModifyUserModal depth={1} member={member} />,
  depth: 1,
});

// ReactNode만 렌더 (type: 'custom' — 배경/헤더 없음)
handleModal({
  isOpen: true,
  type: 'custom',
  contents: <MyStandaloneOverlay />,
  depth: 1,
});
```

---

## 7. modal `type` 종류

| type             | UI                   | 버튼        | 비고                      |
| ---------------- | -------------------- | ----------- | ------------------------- |
| `alert`          | 아이콘 + 텍스트      | 확인        | `alertModal()` 단축 API   |
| `error`          | 에러 아이콘 + 텍스트 | 확인        | `errorModal()` 단축 API   |
| `select`         | 아이콘 + 텍스트      | 취소 / 확인 | `callback` = 확인 시      |
| `error-select`   | 에러 아이콘          | 취소 / 확인 | 위험한 확인               |
| `''` (빈 문자열) | 헤더 + 본문 + X      | X로 닫기    | `title`, `className` 활용 |
| `custom`         | contents만           | 없음        | 오버레이 직접 구현        |

---

## 8. depth (레이어) 동작

### 8.1 개념

- depth **1 = 최하층**, 숫자가 클수록 **위에** 쌓입니다.
- z-index: `1050 + (depth - 1) * 10` (`getModalZIndex`)
- 최대 **10단** (`MODAL_MAX_DEPTH`). 초과 시 depth 10에 고정.

### 8.2 depth 지정 규칙

모든 API(`handleModal`, `alertModal`, `errorModal`)에서 **depth 미지정 시
1**입니다.  
중첩 시에는 열기·닫기 모두 **같은 depth 체계**를 맞춥니다.

```tsx
// 페이지에서 1층 모달 열기
handleModal({
  isOpen: true,
  depth: 1,
  title: '사용자 등록',
  contents: <RegisterUserModal depth={1} />,
});
```

모달 내부 컴포넌트는 props로 `depth`를 받아 **닫을 때 같은 depth**를 사용합니다.

```tsx
const RegisterUserModal = ({ depth }: { depth: number }) => {
  const { closeModal, errorModal } = useModal();

  const handleClose = () => closeModal(depth);

  const onSubmit = () => {
    mutate(payload, {
      onSuccess: () => closeModal(depth),
      onError: (err) =>
        errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth + 1),
    });
  };
};
```

### 8.3 닫기 API 차이

| API                 | 동작                                      |
| ------------------- | ----------------------------------------- |
| `closeModal(depth)` | **해당 depth만** 닫음. 더 위 depth는 유지 |
| `resetModal(depth)` | 해당 depth **및 그 위 depth 전부** 닫음   |
| `resetAllModals()`  | depth 1부터 전부 닫음                     |

`CustomModal`의 확인/취소 버튼은 기본적으로 `resetModal(depth)`를 호출합니다.

### 8.4 handleModal 열 때 하위 depth 정리

같은 depth 또는 상위 depth를 `handleModal({ isOpen: true, depth: N })`로 열면  
**depth N+1 이상은 자동 reset**됩니다. (겹침 방지)

---

## 9. ModalStateType 주요 필드

`handleModal` 옵션 및 `alertModal` / `errorModal`의 `depth`(두 번째 인자)입니다.

| 필드           | 타입                        | 기본값   | 설명                                                        |
| -------------- | --------------------------- | -------- | ----------------------------------------------------------- |
| `isOpen`       | boolean                     | —        | `handleModal` 필수. `alertModal`/`errorModal`은 자동 `true` |
| `contents`     | string \| ReactNode         | `null`   | 본문                                                        |
| `type`         | string (union)              | `''`     | 모달 종류 (§7)                                              |
| `depth`        | number                      | `1`      | 레이어 번호                                                 |
| `title`        | string \| ReactNode \| null | `''`     | type `''`일 때 헤더 제목                                    |
| `callback`     | `() => void`                | noop     | select 확인 / alert 확인 후                                 |
| `closeAction`  | `() => void`                | noop     | 닫힐 때 (확인·X 공통)                                       |
| `closeAction2` | `() => void`                | noop     | select 취소 버튼 전용                                       |
| `cancelAction` | `() => void`                | noop     | 취소 시 추가                                                |
| `className`    | string                      | `''`     | `.modal_contents` 추가 클래스                               |
| `width`        | string                      | —        | alert_modal 너비                                            |
| `btnText`      | string                      | `'확인'` | select 확인 버튼                                            |
| `btnText2`     | string                      | `'취소'` | select 취소 버튼                                            |
| `noIcon`       | boolean                     | `false`  | alert/select 아이콘 숨김                                    |
| `isPosTop`     | boolean                     | `false`  | type `''` 모달 상단 정렬                                    |

전체 타입: `common/components/modal/interface/index.ts`

---

## 10. 사용 예시 모음

### 10.1 페이지 — 삭제 확인

```tsx
const { handleModal } = useModal();

const onDelete = () => {
  handleModal({
    isOpen: true,
    contents: '삭제하시겠습니까?',
    type: 'select',
    depth: 1,
    callback: () => mutateDelete(id),
  });
};
```

### 10.2 React Query mutation — 성공/실패 알림 (페이지 최상위)

```tsx
const { alertModal, errorModal } = useModal();

return useMutation({
  mutationFn: saveApi,
  onSuccess: (res) => alertModal(res?.data?.message ?? '저장되었습니다.'),
  onError: (err: any) =>
    errorModal(err?.data?.message ?? '에러가 발생했습니다.'),
});
```

모달 **안에서** 호출하는 hook은 `depth` 인자를 받아 `alertModal(msg, depth)` /
`errorModal(msg, depth)`에 넘깁니다.

### 10.3 중첩 — 폼 모달 + 에러 알림

```tsx
// List.tsx — 1층 열기
handleModal({
  isOpen: true,
  title: '사용자 수정',
  contents: <ModifyUserModal depth={1} member={member} />,
  depth: 1,
});

// ModifyUserModal.tsx — 저장 성공 시 1층만 닫기
const { closeModal } = useModal();
putMember(payload, { onSuccess: () => closeModal(depth) });
```

### 10.4 API hook — alertModal / errorModal 단축 API

```tsx
// Before
handleModal({
  isOpen: true,
  contents: msg,
  type: 'alert',
  depth,
});

// After — depth는 두 번째 인자(숫자)
alertModal(msg, depth);
errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
```

---

## 11. ModalHost 부가 동작

| 동작             | 설명                                                                           |
| ---------------- | ------------------------------------------------------------------------------ |
| body scroll lock | 모달 1개 이상 열리면 `document.body overflow: hidden`                          |
| scrollbar 보정   | 스크롤바 너비만큼 `padding-right`                                              |
| 라우트 변경      | pathname 변경 시 `resetAllModals()`                                            |
| instanceKey      | `createModalState`가 호출마다 갱신 — 같은 depth에서 type 교체 시 DOM 잔상 방지 |

---

## 12. depth 늘리기 / 줄이기

`MODAL_MAX_DEPTH`(`modalUtils.ts`)와 atom 개수(`state/index.ts`, `useModal.ts`,
`ModalHost.tsx`)를 **함께** 맞춰야 합니다.

---

## 13. 트러블슈팅

| 증상                           | 원인                    | 해결                                         |
| ------------------------------ | ----------------------- | -------------------------------------------- |
| 모달이 안 뜸                   | `ModalHost` 미마운트    | `App.tsx`에 `<ModalHost />` 추가             |
| 모달이 페이지 뒤에 가려짐      | z-index / SCSS          | `getModalZIndex`, `.modal_wrap` 확인         |
| alertModal이 부모 모달 뒤에 뜸 | depth 생략(1)           | `errorModal(msg, 부모+1)` 등 depth 숫자 지정 |
| 닫아도 스크롤 안 됨            | 비정상 종료로 lock 유지 | `resetAllModals()` 호출 또는 새로고침        |
| 아이콘 404                     | `VITE_BASE_URL`         | env 및 `public/assets/icons/` 경로 확인      |
| 라우트 이동 후 모달 잔존       | ModalHost 밖에서 라우팅 | App 레벨에 ModalHost 배치                    |

---

## 14. 관련 파일 빠른 참조

```
src/
├── manual/
│   └── useModal.md                 ← 이 문서
├── App.tsx                         ← ModalHost 마운트
├── common/
│   ├── hooks/
│   │   └── useModal.ts
│   └── components/
│       └── modal/
│           ├── ModalHost.tsx
│           ├── CustomModal.tsx
│           ├── modalUtils.ts
│           ├── interface/index.ts
│           └── state/index.ts
└── styles/common/global.scss       ← modal SCSS (ctl)
```

---

## 15. 체크리스트 (새 프로젝트)

- [ ] `jotai` 설치
- [ ] §3 파일 복사
- [ ] modal SCSS 또는 동등 스타일 적용
- [ ] `App`(또는 root layout)에 `<ModalHost />` 추가
- [ ] `VITE_BASE_URL` 및 닫기 아이콘 asset 배치
- [ ] 컴포넌트에서 `useModal()` import 후 `alertModal` / `errorModal` /
      `handleModal` 사용
- [ ] 헤더 모달 inner 컴포넌트에 `depth` prop 전달 + `closeModal(depth)` 패턴
      적용
