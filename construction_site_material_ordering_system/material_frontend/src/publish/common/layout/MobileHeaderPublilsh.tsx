import { useEffect, useRef, useState } from 'react';
import NotificationPopupPublish from '../components/mo-notification/NotificationPopupPublish';

const MobileHeaderPublilsh = ({
  headerClass,
  headerTitle = '',
}: {
  headerClass?: string;
  headerTitle?: string;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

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

  return (
    <>
      {isNotificationOpen && (
        <NotificationPopupPublish
          onClose={() => setIsNotificationOpen(false)}
        />
      )}

      <header className={`mobile_header ${headerClass}`}>
        <nav className='my_sidemenu'>
          <div className='navbar-header'>
            <div className='header_left_wrap'>
              <h2>{headerTitle}</h2>
            </div>

            <div className='header_right_wrap flex_row_center g-14px'>
              <button className='alarm ver2 on' onClick={toggleNotification} />

              <button
                className={`hamburger-btn ${isOpen ? 'active' : ''}`}
                onClick={toggleMenu}
                aria-label='메뉴 토글'
              >
                <span></span>
                <span></span>
                <span></span>
              </button>
              {/* <button className="mo-search-btn" /> */}
            </div>
          </div>
          <div
            className={`menu-sidebar ${isOpen ? 'open' : ''}`}
            ref={sidebarRef}
          >
            <ul className='menu-list'>
              <li>
                <h1 className='sidebar_logo'>이대리의 자재 요청 관리</h1>
                <button className='close_btn' onClick={handleClose} />
              </li>
              <li>
                <b>이대리</b>님
              </li>
              <li className='m-menu m1 active'>
                <a href=''>대시보드</a>
              </li>
              <li className='m-menu m2'>
                <a href=''>홍보페이지</a>
              </li>
              <li className='m-menu m3'>
                <a href=''>자재 요청</a>
              </li>
              <li className='m-menu m4'>
                <a href=''>구매 요청</a>
              </li>
              <li className='m-menu m5'>
                <a href=''>마이페이지</a>
              </li>
              <li className='m-menu m6'>
                <a href=''>팀 관리</a>
              </li>
              <li className='m-menu m7'>
                <a href=''>문의하기</a>
              </li>
            </ul>
            <div className='logout_wrap'>
              <button className='logout'>로그아웃</button>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
};

export default MobileHeaderPublilsh;
