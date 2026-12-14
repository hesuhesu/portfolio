import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import CenterInfoBtnPublish from '@/publishing/common/components/button/CenterInfoBtnPublish';
import { clearSession } from '@/common/utils/auth';
import {
  getActiveCode,
  setActiveAccountByCode,
  subscribeDeviceStore,
} from '@/common/utils/deviceStore';
import { toAppPath } from '@/common/utils/routePath';
import { useGetAccountSummaries } from '../hooks/useGetAccountSummaries';

type PrivateHomeTopBarProps = {
  /** subpage: 센터 버튼만(뒤로가기 행 우측). home: 고객명 + 센터 버튼 */
  variant?: 'home' | 'subpage';
};

/** 로그인 후 화면 상단 — 고객명·센터 정보 */
function PrivateHomeTopBar({ variant = 'home' }: PrivateHomeTopBarProps) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: accounts = [] } = useGetAccountSummaries();
  const [activeCode, setActiveCode] = useState(() => getActiveCode());

  useEffect(
    () =>
      subscribeDeviceStore(() => {
        setActiveCode(getActiveCode());
      }),
    [],
  );

  const activeAccount =
    accounts.find((item) => item.code === activeCode) ?? accounts[0];

  const handleDeviceReset = () => {
    clearSession();
    queryClient.clear();
    navigate(toAppPath('login'), { replace: true });
  };

  const handleAddOtp = () => {
    navigate(`${toAppPath('login/otp')}?return=home`);
  };

  const handleSelectAccount = (code: string) => {
    if (!setActiveAccountByCode(code)) return;
    setActiveCode(code);
    queryClient.invalidateQueries({ queryKey: ['accountSummaries'] });
  };

  const centerButton = (
    <CenterInfoBtnPublish
      accounts={accounts}
      activeCode={activeCode}
      onSelectAccount={handleSelectAccount}
      onAddOtp={handleAddOtp}
      onLogout={handleDeviceReset}
    />
  );

  if (variant === 'subpage') {
    return centerButton;
  }

  return (
    <section className="top_sec pt-16px pb-8px flex_row_between_center">
      <span className="user_name">
        <b>{activeAccount?.customerName ?? '고객'}</b>님
      </span>
      {centerButton}
    </section>
  );
}

export default PrivateHomeTopBar;
