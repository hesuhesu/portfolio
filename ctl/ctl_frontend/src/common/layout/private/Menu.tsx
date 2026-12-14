/**
 * @file PrivateLayout 좌측 GNB
 * @description RouterConfig PrivateLayout 하위 라우트의 leaf 경로로 goToNavigation 이동
 * @see router/RouterConfig.tsx
 * @see hooks/useGoToNavigation.ts
 * @see common/utils/menuPermissionUtils.ts — menuPermissions role 기반 노출
 */
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { useLocation } from 'react-router-dom';
import { useAtomValue } from 'jotai';
import { useModal } from '../../hooks/useModal';
import useGoToNavigation from '../../hooks/useGoToNavigation';
import { useResetData } from '../../hooks/useResetData';
import MyPageModal from '../../mod/MyPageModal';
import { jwtInfo } from '../../state';
import {
  canShowInNav,
  canShowSystemAdminMenuInNav,
  MENU_ID,
} from '../../utils/menuPermissionUtils';

/** 메뉴 클릭 시 이동할 leaf 경로 (중첩 라우트의 목록/메인 화면) */
const MENU_ROUTES = {
  mainpage: 'mainpage',
  dailyReport: 'daily-report',
  shippingUpload: 'shipping-document-management/shipping-document-upload',
  shippingHistory: 'shipping-document-management/shipping-document-history',
  shippingDeclarationUpload: 'shipping-document-management/declaration-upload',
  sebonFileUpload: 'shipping-document-management/sebon-file-upload',
  significant: 'significant/judgment-log',
  workProcessStatus: 'work-process-status',
  finalResults: 'work-process-status/final-results',
  approvalProcessing: 'approval-management/approval-processing',
  approvalLog: 'approval-management/approval-log',
  userManagement: 'user-management',
  commonRoleManagement: 'common-role-management/role-management',
  businessManagement: 'business-management',
  privacyPolicy: 'privacy-policy',
  termsOfService: 'terms-of-service',
} as const;

/** pathname에 해당 라우트 세그먼트가 포함되는지 (base path 무관) */
const isPathActive = (pathname: string, route: string) =>
  pathname.includes(`/${route}`);

/** 소메뉴가 있는 대메뉴 — 각각 독립적으로 펼침/접힘 */
type OpenSubMenus = {
  shipping: boolean;
  approval: boolean;
  workProcess: boolean;
};

const INITIAL_OPEN_SUB_MENUS: OpenSubMenus = {
  shipping: false,
  approval: false,
  workProcess: false,
};

const Menu = () => {
  const jwt = useAtomValue(jwtInfo);
  const menuPermissions = jwt?.menuPermissions;
  const systemRole = jwt?.role;
  const { resetData } = useResetData();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const { pathname } = useLocation();

  const showDashboard = canShowInNav(menuPermissions, MENU_ID.dashboard);
  const showDailyReport = canShowInNav(menuPermissions, MENU_ID.dailyReport);
  const showShipping = canShowInNav(menuPermissions, MENU_ID.shipping);
  const showSignificant = canShowInNav(menuPermissions, MENU_ID.significant);
  const showWorkProcess = canShowInNav(
    menuPermissions,
    MENU_ID.workProcessStatus,
  );
  const showApproval = canShowInNav(menuPermissions, MENU_ID.approval);
  const showUserManagement = canShowSystemAdminMenuInNav(
    systemRole,
    menuPermissions,
    MENU_ID.userManagement,
  );
  const showRuleManagement = canShowSystemAdminMenuInNav(
    systemRole,
    menuPermissions,
    MENU_ID.ruleManagement,
  );
  const showBusinessManagement = canShowInNav(
    menuPermissions,
    MENU_ID.businessManagement,
  );

  const [openSubMenus, setOpenSubMenus] = useState<OpenSubMenus>(
    INITIAL_OPEN_SUB_MENUS,
  );
  const prevPathnameRef = useRef(pathname);

  // pathname 변경 시 해당 섹션만 자동 펼침/접힘 — 다른 대메뉴 펼침 상태는 유지
  useEffect(() => {
    const prev = prevPathnameRef.current;
    const wasShipping = prev.includes('/shipping-document-management');
    const isShipping = pathname.includes('/shipping-document-management');
    const wasApproval = prev.includes('/approval-management');
    const isApproval = pathname.includes('/approval-management');
    const wasWorkProcess = prev.includes('/work-process-status');
    const isWorkProcess = pathname.includes('/work-process-status');

    setOpenSubMenus((current) => {
      const next = { ...current };

      if (!wasShipping && isShipping && showShipping) {
        next.shipping = true;
      } else if (wasShipping && !isShipping) {
        next.shipping = false;
      }

      if (!wasApproval && isApproval && showApproval) {
        next.approval = true;
      } else if (wasApproval && !isApproval) {
        next.approval = false;
      }

      if (!wasWorkProcess && isWorkProcess && showWorkProcess) {
        next.workProcess = true;
      } else if (wasWorkProcess && !isWorkProcess) {
        next.workProcess = false;
      }

      return next;
    });

    prevPathnameRef.current = pathname;
  }, [pathname, showShipping, showApproval, showWorkProcess]);

  const toggleSubMenu = (menuKey: keyof OpenSubMenus) => {
    setOpenSubMenus((prev) => ({
      ...prev,
      [menuKey]: !prev[menuKey],
    }));
  };

  const handleMenuClick = (e: MouseEvent<HTMLElement>, url: string) => {
    e.preventDefault();
    goToNavigation(url, {}, false);
  };

  // 마이페이지 모달
  const handleMyPageModal = () => {
    handleModal({
      isOpen: true,
      title: '마이페이지',
      className: 'm_md',
      contents: <MyPageModal depth={1} />,
      depth: 1,
      type: '',
    });
  };

  const handleLogout = () => {
    handleModal({
      isOpen: true,
      contents: '로그아웃 하시겠습니까?',
      type: 'select',
      depth: 1,
      callback: async () => {
        await resetData();
        goToNavigation('login', {}, true);
      },
    });
  };

  return (
    <nav className='web_nav_wrap web'>
      <h1>
        <a href='/' onClick={(e) => handleMenuClick(e, MENU_ROUTES.mainpage)}>
          <img
            alt='관세법인 씨티엘 LOGO'
            src={`${import.meta.env.VITE_BASE_URL}/assets/images/logo_wh.png`}
            width={120}
            height={26}
          />
        </a>
      </h1>

      <div className='top_wrap flex_col_between_center'>
        <ul className='nav_list main_menu'>
          {showDashboard && (
            <li
              className={`a1 ${isPathActive(pathname, MENU_ROUTES.mainpage) ? 'active' : ''}`}
              onClick={(e) => handleMenuClick(e, MENU_ROUTES.mainpage)}
            >
              <a>메인페이지</a>
            </li>
          )}
          {showDailyReport && (
            <li
              className={`a2 ${isPathActive(pathname, MENU_ROUTES.dailyReport) ? 'active' : ''}`}
              onClick={(e) => handleMenuClick(e, MENU_ROUTES.dailyReport)}
            >
              <a>데일리 리포트</a>
            </li>
          )}
          {showShipping && (
            <li className={`a3 sub ${openSubMenus.shipping ? 'open' : ''}`}>
              <div
                className='main_menu_article'
                onClick={() => toggleSubMenu('shipping')}
              >
                <a onClick={(e) => e.preventDefault()}>선적서류 관리</a>
                <div className='menu_arrow' />
              </div>
              <ul className='sub_menu_wrap'>
                {showShipping && (
                  <li
                    className={`sub_menu ${isPathActive(pathname, MENU_ROUTES.shippingUpload) ? 'active' : ''}`}
                    onClick={() =>
                      goToNavigation(MENU_ROUTES.shippingUpload, {}, false)
                    }
                  >
                    선적서류 업로드(OCR)
                  </li>
                )}
                {showShipping && (
                  <li
                    className={`sub_menu ${isPathActive(pathname, MENU_ROUTES.shippingHistory) ? 'active' : ''}`}
                    onClick={() =>
                      goToNavigation(MENU_ROUTES.shippingHistory, {}, false)
                    }
                  >
                    선적서류 내역
                  </li>
                )}
                {showShipping && (
                  <li
                    className={`sub_menu ${isPathActive(pathname, MENU_ROUTES.shippingDeclarationUpload) ? 'active' : ''}`}
                    onClick={() =>
                      goToNavigation(
                        MENU_ROUTES.shippingDeclarationUpload,
                        {},
                        false,
                      )
                    }
                  >
                    신고서 업로드
                  </li>
                )}
                {/* {showShipping && (
                  <li
                    className={`sub_menu ${isPathActive(pathname, MENU_ROUTES.sebonFileUpload) ? 'active' : ''}`}
                    onClick={() =>
                      goToNavigation(MENU_ROUTES.sebonFileUpload, {}, false)
                    }
                  >
                    세번 파일 업로드
                  </li>
                )} */}
              </ul>
            </li>
          )}
          {showSignificant && (
            <li
              className={`a4 ${isPathActive(pathname, 'significant') ? 'active' : ''}`}
              onClick={(e) => handleMenuClick(e, MENU_ROUTES.significant)}
            >
              <a>특이사항</a>
            </li>
          )}
          {showWorkProcess && (
            <li
              className={`a5 sub ${openSubMenus.workProcess ? 'open' : ''}`}
            >
              <div
                className='main_menu_article'
                onClick={() => toggleSubMenu('workProcess')}
              >
                <a onClick={(e) => e.preventDefault()}>업무 진행 현황</a>
                <div className='menu_arrow' />
              </div>
              <ul className='sub_menu_wrap'>
                <li
                  className={`sub_menu ${isPathActive(pathname, MENU_ROUTES.workProcessStatus) && !isPathActive(pathname, MENU_ROUTES.finalResults) ? 'active' : ''}`}
                  onClick={() =>
                    goToNavigation(MENU_ROUTES.workProcessStatus, {}, false)
                  }
                >
                  검증 건 목록
                </li>
                <li
                  className={`sub_menu ${isPathActive(pathname, MENU_ROUTES.finalResults) ? 'active' : ''}`}
                  onClick={() =>
                    goToNavigation(MENU_ROUTES.finalResults, {}, false)
                  }
                >
                  최종 결과지
                </li>
              </ul>
            </li>
          )}
          {showApproval && (
            <li className={`a6 sub ${openSubMenus.approval ? 'open' : ''}`}>
              <div
                className='main_menu_article'
                onClick={() => toggleSubMenu('approval')}
              >
                <a onClick={(e) => e.preventDefault()}>승인 관리</a>
                <div className='menu_arrow' />
              </div>
              <ul className='sub_menu_wrap'>
                <li
                  className={`sub_menu ${isPathActive(pathname, MENU_ROUTES.approvalProcessing) ? 'active' : ''}`}
                  onClick={() =>
                    goToNavigation(MENU_ROUTES.approvalProcessing, {}, false)
                  }
                >
                  승인 처리
                </li>
                <li
                  className={`sub_menu ${isPathActive(pathname, MENU_ROUTES.approvalLog) ? 'active' : ''}`}
                  onClick={() =>
                    goToNavigation(MENU_ROUTES.approvalLog, {}, false)
                  }
                >
                  승인 로그
                </li>
              </ul>
            </li>
          )}
          {showUserManagement && (
            <li
              className={`b1 ${isPathActive(pathname, MENU_ROUTES.userManagement) ? 'active' : ''}`}
              onClick={(e) => handleMenuClick(e, MENU_ROUTES.userManagement)}
            >
              <a>사용자 관리</a>
            </li>
          )}
          {showRuleManagement && (
            <li
              className={`b2 ${isPathActive(pathname, 'common-role-management') ? 'active' : ''}`}
              onClick={(e) =>
                handleMenuClick(e, MENU_ROUTES.commonRoleManagement)
              }
            >
              <a>공통 룰 관리</a>
            </li>
          )}
          {showBusinessManagement && (
            <li
              className={`b3 ${isPathActive(pathname, MENU_ROUTES.businessManagement) ? 'active' : ''}`}
              onClick={(e) =>
                handleMenuClick(e, MENU_ROUTES.businessManagement)
              }
            >
              <a>업체 관리</a>
            </li>
          )}
        </ul>

        <div className='bottom_wrap'>
          <div className='nav_bottom_contents_wrap'>
            <button
              type='button'
              className='gnb_b1'
              onClick={() =>
                goToNavigation(MENU_ROUTES.termsOfService, {}, false)
              }
            >
              서비스 이용약관
            </button>
            <button
              type='button'
              className='gnb_b2'
              onClick={() =>
                goToNavigation(MENU_ROUTES.privacyPolicy, {}, false)
              }
            >
              개인정보 처리방침
            </button>
          </div>
        </div>
      </div>

      <div className='menu_user_wrap'>
        <span className='user_name pointer' onClick={handleMyPageModal}>
          {jwt?.name ? `${jwt.name}님` : '-'}
        </span>
        <button
          type='button'
          className='logout'
          aria-label='로그아웃'
          onClick={handleLogout}
        />
      </div>
    </nav>
  );
};

export default Menu;
