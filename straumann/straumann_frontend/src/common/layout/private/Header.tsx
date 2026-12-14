import { jwtInfo } from '../../state';
import { getRoleLabel, isManager } from '../../utils/role';
import UserInfoPopup from '../../components/popups/UserInfoPopup';
import useGoToNavigation from '../../hooks/useGoToNavigation';
import { useHeaderMenu } from '../../hooks/useHeaderMenu';
import { useModal } from '../../hooks/useModal';
import { useResetData } from '../../hooks/useResetData';
import { useAtomValue } from 'jotai';
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

const Header = () => {
  const jwt = useAtomValue(jwtInfo);

  const [isOpen, setIsOpen] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

  const location = useLocation();
  const currentPath = location.pathname;

  const headerMenu = useHeaderMenu();

  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const { resetData } = useResetData();

  useEffect(() => {
    setIsNotificationOpen(false);
  }, [location]);

  // 경로 매핑 함수 -> 매 프로젝트 마다 기준점이 다를 수 있어 수정 필요
  const getActiveClass = (path: string) => {
    return currentPath.includes(`/${path}`) ? 'active' : '';
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      sidebarRef.current &&
      !sidebarRef.current.contains(event.target as Node) &&
      isOpen
    ) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
  };

  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const toggleNotification = () => {
    setIsNotificationOpen(!isNotificationOpen);
  };

  const handleLogout = () => {
    handleModal({
      isOpen: true,
      title: '로그아웃',
      contents: '로그아웃 하시겠습니까?',
      type: 'select',
      callback: () => {
        resetData();
        goToNavigation('login', {}, true);
      },
    });
  };

  return (
    <>
      {isNotificationOpen && (
        <UserInfoPopup onClose={() => setIsNotificationOpen(false)} />
      )}
      <header className='header'>
        {/* PC Header */}
        <div className='header_contents_wrap web'>
          <article className='left flex_row_center'>
            <div className='local_nav'>
              <span className='menu1'>{headerMenu.menu1}</span>
              <span className='menu2'>{headerMenu.menu2}</span>
            </div>
          </article>
          <article className='right flex_row_center'>
            <button className='user' onClick={toggleNotification}>
              {isManager(jwt?.role) ? getRoleLabel(jwt?.role) : jwt?.name}님
            </button>
            <button className='logout' onClick={handleLogout}>
              로그아웃
            </button>
          </article>
        </div>

        {/* Mobile Header */}
        <div className='header_contents_wrap mo'>
          <article className='left flex_row_center'>
            <h3 className='mo_header_menu'>{headerMenu.menu1}</h3>
          </article>
          <article className='right flex_row_center'>
            <button className='user mr-16px' onClick={toggleNotification}>
              {isManager(jwt?.role) ? getRoleLabel(jwt?.role) : jwt?.name}님
            </button>
            <button
              className={`hamburger-btn ${isOpen ? 'active' : ''}`}
              onClick={toggleMenu}
              aria-label='메뉴 토글'
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </article>
        </div>
      </header>

      {/* Mobile 사이드 메뉴 */}
      <nav className='my_sidemenu mo'>
        <div
          className={`menu-sidebar ${isOpen ? 'open' : ''}`}
          ref={sidebarRef}
        >
          <section className='top_wrap'>
            <div className='mo-logo-wrap'>
              <h1 className='sidebar_logo'>
                <img
                  alt='logo'
                  src={`${import.meta.env.VITE_URL_PATH}/assets/icons/logo-white-mo.svg`}
                  className='straumann logo'
                  onClick={() => goToNavigation('balance', {}, false)}
                />
              </h1>
              <button className='close_btn' onClick={handleClose} />
            </div>

            <ul className='menu-list'>
              <li
                className={`a2 ${getActiveClass('balance')}`}
                onClick={() => {
                  setIsOpen(false);
                  goToNavigation('balance', {}, false);
                }}
              >
                <span>거래 잔액 확인</span>
                <div className='menu_arrow' />
              </li>
              <li
                className={`a4 ${getActiveClass('tax')}`}
                onClick={() => {
                  setIsOpen(false);
                  goToNavigation('tax', {}, false);
                }}
              >
                <span>세금계산서 내역 조회</span>
                <div className='menu_arrow' />
              </li>
              <li
                className={`a5 ${getActiveClass('contract/search')}`}
                onClick={() => {
                  setIsOpen(false);
                  goToNavigation('contract/search', {}, false);
                }}
              >
                <span>계약 조회</span>
                <div className='menu_arrow' />
              </li>
            </ul>
          </section>

          <div className='flex_end pd-16px'>
            <button className='logout-mo' type='button' onClick={handleLogout}>
              로그아웃
            </button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Header;
