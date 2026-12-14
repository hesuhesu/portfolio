/**
 * @file 앱 라우터 navigate 브리지
 * @description createBrowserRouter 인스턴스를 main에서 등록 — 페이지 모듈 없이 이동
 * @see main.tsx — registerAppRouter
 */

type NavigateOptions = {
  replace?: boolean;
  state?: unknown;
};

type AppRouterLike = {
  navigate: (
    to: string | number,
    options?: NavigateOptions,
  ) => void | Promise<void>;
};

let appRouter: AppRouterLike | null = null;

/** main.tsx에서 RouterProvider 등록 직전에 호출 */
export const registerAppRouter = (router: AppRouterLike) => {
  appRouter = router;
};

/** VITE_BASE_URL + 상대 경로 (useGoToNavigation과 동일 규칙) */
export const buildAppPath = (relativePath: string) => {
  const rel = relativePath.replace(/^\//, '');
  return `${import.meta.env.VITE_BASE_URL}/${rel}`;
};

/** 등록된 라우터로 이동 — 미등록 시 location.assign 폴백 */
export const appNavigate = (to: string, options?: NavigateOptions) => {
  if (appRouter?.navigate) {
    void appRouter.navigate(to, options);
    return;
  }
  if (options?.replace) {
    window.location.replace(to);
    return;
  }
  window.location.assign(to);
};
