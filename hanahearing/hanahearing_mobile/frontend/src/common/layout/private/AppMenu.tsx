import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import PrepareStepsModal from '@/page/login/features/PrepareStepsModal';
import { isLoginOnboardingComplete } from '@/page/login/loginOnboarding';
import { toAppPath } from '@/common/utils/routePath';
import { myHearingHubPath } from '@/page/myhearing/myHearingPaths';

type MenuKey = 'home' | 'care' | 'hearing';

type MenuItem = {
  key: MenuKey;
  menuClass: 'menu1' | 'menu2' | 'menu3';
  label: string;
  isActive: boolean;
};

const iconBase = `${import.meta.env.BASE_URL}assets/icons`;

function menuIconSrc(menuClass: MenuItem['menuClass'], isActive: boolean) {
  return `${iconBase}/${menuClass}${isActive ? '-active' : ''}.svg`;
}

/** 앱 하단 메뉴 — 온보딩 미완료 시 준비 단계 모달 */
function AppMenu() {
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
  const [isPrepModalOpen, setIsPrepModalOpen] = useState(false);

  const pathname = location.pathname;
  const isHomeActive =
    pathname.endsWith('/home') ||
    pathname.includes('/home/listening-record') ||
    pathname.endsWith('/login') ||
    pathname.endsWith('/login/') ||
    pathname.includes('/login/');
  const isCareActive = pathname.includes('/mycare_journey');
  const isHearingActive = pathname.includes('/myhearing');

  const menuItems: MenuItem[] = [
    { key: 'home', menuClass: 'menu1', label: '홈', isActive: isHomeActive },
    {
      key: 'care',
      menuClass: 'menu2',
      label: '케어 여정',
      isActive: isCareActive,
    },
    {
      key: 'hearing',
      menuClass: 'menu3',
      label: '청력·보청기',
      isActive: isHearingActive,
    },
  ];

  const handleMenuClick = (menu: MenuKey) => {
    if (menu === 'home') {
      void Promise.all([
        queryClient.invalidateQueries({ queryKey: ['accountSummaries'] }),
        queryClient.invalidateQueries({ queryKey: ['homeSummary'] }),
        queryClient.invalidateQueries({ queryKey: ['myPoint'] }),
        queryClient.invalidateQueries({ queryKey: ['homeHearingAidSummary'] }),
      ]);
      navigate(
        toAppPath(isLoginOnboardingComplete() ? 'home' : 'login'),
        { replace: false },
      );
      return;
    }

    if (!isLoginOnboardingComplete()) {
      setIsPrepModalOpen(true);
      return;
    }

    if (menu === 'care') {
      void queryClient.invalidateQueries({ queryKey: ['careJourney'] });
      navigate(toAppPath('mycare_journey'));
      return;
    }

    if (menu === 'hearing') {
      void Promise.all([
        queryClient.invalidateQueries({ queryKey: ['myHearingDevices'] }),
        queryClient.invalidateQueries({ queryKey: ['myCareDocuments'] }),
        queryClient.invalidateQueries({ queryKey: ['speechUnderstanding'] }),
        queryClient.invalidateQueries({ queryKey: ['audiogramDefault'] }),
        queryClient.invalidateQueries({ queryKey: ['monthlyReport'] }),
      ]);
      navigate(toAppPath(myHearingHubPath()));
    }
  };

  return (
    <>
      <nav className="menu_nav" aria-label="주요 메뉴">
        {menuItems.map(({ key, menuClass, label, isActive }) => (
          <button
            key={key}
            type="button"
            className={`menu_btn ${menuClass}${isActive ? ' active' : ''}`}
            onClick={() => handleMenuClick(key)}
          >
            <img
              className="menu_icon"
              src={menuIconSrc(menuClass, isActive)}
              alt=""
              width={24}
              height={24}
              draggable={false}
            />
            <span className="menu_text">{label}</span>
          </button>
        ))}
      </nav>

      {isPrepModalOpen ? (
        <PrepareStepsModal onClose={() => setIsPrepModalOpen(false)} />
      ) : null}
    </>
  );
}

export default AppMenu;
