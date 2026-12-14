import { Outlet } from 'react-router-dom';
import AppMenu from './private/AppMenu';
import { useGetAccountSummaries } from '@/page/home/hooks/useGetAccountSummaries.ts';
import { useSyncActivatedCodesToNative } from '@/common/hooks/useSyncActivatedCodesToNative.ts';

/** 로그인 후 화면 — 퍼블 PrivateLayoutPublish와 동일 구조 */
function PrivateLayout() {
  // TODO: JWT 인증 체크, 토큰 갱신 로직 추가

  const { data: accounts = [], isSuccess: isAccountsLoaded } =
    useGetAccountSummaries();

  useSyncActivatedCodesToNative();

  return (
    <div className="private_wrap">
      <main>
        <Outlet />
      </main>
      <AppMenu />
    </div>
  );
}

export default PrivateLayout;
