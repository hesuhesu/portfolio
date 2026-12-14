import { Outlet, useLocation } from 'react-router-dom';
import AppMenu from './private/AppMenu';

/** 설문·가이드 온보딩 — 하단 메뉴 미표시 */
function isOnboardingFlowWithoutFooter(pathname: string): boolean {
  return (
    pathname.includes('/login/listening-record') ||
    pathname.includes('/login/fitting-guide')
  );
}

/** 로그인 전 화면 — 퍼블 PrivateLayoutPublish와 동일 구조 */
function PublicLayout() {
  const { pathname } = useLocation();
  const hideFooter = isOnboardingFlowWithoutFooter(pathname);

  return (
    <div className={`private_wrap${hideFooter ? ' no_footer' : ''}`}>
      <main>
        <Outlet />
      </main>
      {!hideFooter ? <AppMenu /> : null}
    </div>
  );
}

export default PublicLayout;
