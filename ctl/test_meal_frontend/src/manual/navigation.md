# Navigation 사용 메뉴얼

`useGoToNavigation` — React Router `navigate`를 **base path(`VITE_BASE_URL`)** 에 맞게 감싼 hook입니다.

---

## 1. 환경 변수

```env
VITE_BASE_URL=/          # 앱 base path (RouterConfig path와 동일)
```

`router/RouterConfig.tsx`:

```tsx
const path = import.meta.env.VITE_BASE_URL ?? '/';

createBrowserRouter([{ path, element: <App />, children: [...] }]);
```

---

## 2. API

```tsx
import useGoToNavigation from '@/common/hooks/useGoToNavigation';

const { goToNavigation } = useGoToNavigation();

// 문자열 경로 (base path 자동 접두)
goToNavigation('login', {}, false);
goToNavigation('project-management', { projectId: '1' }, false);

// history back
goToNavigation(-1, {}, false);

// replace (뒤로가기 스택 대체)
goToNavigation('login', {}, true);
```

### 시그니처

```ts
goToNavigation(
  url: string | -1 | number,  // 'login' | -1 등
  state: object,               // navigate state (없으면 {})
  isReplace: boolean,          // replace 옵션
): void
```

- **문자열** `url`: `` `${VITE_BASE_URL}/${url}` `` 로 이동 (앞 슬래시는 env에 따름)
- **숫자** `url`: `navigate(url)` — `-1`은 뒤로가기

---

## 3. 사용 예

### 로그인 후 이동

```tsx
// hooks/인증인가/usePostAuthLogin.ts 패턴
onSuccess: () => {
  goToNavigation('project-management', {}, false);
};
```

### 인증 만료 → 로그인 (replace)

```tsx
goToNavigation('login', {}, true);
```

### PrivateLayout 토큰 만료

```tsx
handleModal({
  isOpen: true,
  type: 'alert',
  closeAction: () => goToNavigation('login', {}, true),
  ...
});
```

---

## 4. 주의사항

- 상대 경로만 넘깁니다. `/login` 전체 URL이 아니라 `'login'`.
- `state`는 사용하지 않으면 `{}`를 넘기는 기존 패턴이 많습니다.
- `RequireAuth`·`ModalHost` 라우트 reset과 함께 쓰일 때 replace로 로그인 스택 정리를 권장합니다.

---

## 5. (권장) 향후 API 개선

```tsx
// 제안 — 옵션 객체 (미구현)
navigateTo('login', { replace: true });
navigateTo(-1);
```

기존 `goToNavigation`은 deprecated 래퍼로 유지하고 점진 이전할 수 있습니다.

---

## 6. 관련 파일

```
common/hooks/useGoToNavigation.ts
router/RouterConfig.tsx
.env.*  (VITE_BASE_URL)
```

---

## 7. 체크리스트

- [ ] `VITE_BASE_URL`와 `RouterConfig` path 일치
- [ ] 로그아웃·만료 시 `replace: true` 검토
- [ ] 외부 링크는 `window.location` / `<a>` — 이 hook은 SPA 내부 전용
