# Toast 사용 메뉴얼

가벼운 알림(저장 완료, 인증코드 발송 등)용 **전역 토스트**입니다.  
확인이 필요한 메시지는 [useModal.md](./useModal.md)의 `alertModal` / `errorModal` / `handleModal`을 사용합니다.

---

## 1. 모달 vs 토스트

| 구분 | Toast | Modal (`alertModal` 등) |
|------|-------|-------------------------|
| 사용자 액션 | 자동 사라짐 (delay) | 확인 버튼 필요 |
| 용도 | 부가 피드백 | 오류·중요 안내·확인/취소 |
| 화면 차단 | 없음 | 배경 딤 + scroll lock |
| z-index | 12000 | depth별 1050+ |

---

## 2. 필수 세팅

### 의존성

- `jotai`
- `react-bootstrap` (Toast UI)

### App 셸

```tsx
// App.tsx
import Toast from './common/components/toast/Toast';

<Toast />
```

`ModalHost`·`GlobalLoading`과 형제로 **앱 루트**에 한 번만 마운트합니다.

### 상태 atom

`common/state/index.ts`:

- `toastAtom` — 현재 표시 payload
- `showToastAtom` — write-only 트리거

---

## 3. 사용법

```tsx
import { useSetAtom } from 'jotai';
import { showToastAtom } from '@/common/state';

const showToast = useSetAtom(showToastAtom);

// 성공
showToast({
  string: '저장되었습니다.',
  type: 0,
});

// 오류
showToast({
  string: '인증코드 발송에 실패했습니다.',
  type: 1,
  title: '오류', // 선택
  delay: 4000,   // ms, 기본 3000
});
```

### `ToastPayload` 필드

| 필드 | 타입 | 기본 | 설명 |
|------|------|------|------|
| `string` | string | — | 본문 (필수) |
| `type` | `0 \| 1` | `0` | `0` 알림, `1` 오류 |
| `title` | string | type별 기본 | 헤더 라벨 |
| `delay` | number | `3000` | 자동 닫힘 (ms) |
| `size` | string | `'lg'` | (예약) |

---

## 4. 관련 파일

```
common/
├── state/index.ts          ← toastAtom, showToastAtom
└── components/toast/
    └── Toast.tsx           ← UI (position: bottom-end)
App.tsx                     ← <Toast />
```

---

## 5. 신규 프로젝트 체크리스트

- [ ] `toastAtom` / `showToastAtom` 복사
- [ ] `Toast.tsx` + Bootstrap Toast 스타일
- [ ] `App.tsx`에 `<Toast />`
- [ ] 팀 정책: 어떤 메시지는 Toast vs Modal인지 합의

---

## 6. (권장) 향후 개선

모달의 `alertModal` / `errorModal`과 대칭되도록:

```tsx
// 제안 — 아직 미구현
const { successToast, errorToast } = useToast();
successToast('저장되었습니다.');
```

도입 시 이 문서와 `common/hooks/useToast.ts`를 함께 추가하면 됩니다.
