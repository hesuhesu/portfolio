import { useEffect, useRef, useState } from 'react';
import UserInfoPopupPublish from '../../components/popup/UserInfoPopupPublish';

const HeaderPublish = () => {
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
        <UserInfoPopupPublish onClose={() => setIsNotificationOpen(false)} />
      )}
      <header className='header'>
        {/* PC Header */}
        <div className='header_contents_wrap web'>
          <article className='left flex_row_center'>
            <div className='local_nav'>
              <span className='menu1'>menu1</span>
              <span className='menu2'>menu2</span>
            </div>
          </article>
          <article className='right flex_row_center'>
            <button className='user' onClick={toggleNotification}>
              홍길동님
            </button>
            <button className='logout'>로그아웃</button>
          </article>
        </div>

        {/* Mobile Header */}
        <div className='header_contents_wrap mo'>
          <article className='left flex_row_center'>
            <h3 className='mo_header_menu'>MENU</h3>
          </article>
          <article className='right flex_row_center'>
            <button className='user mr-16px' onClick={toggleNotification}>
              홍길동님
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
                />
              </h1>
              <button className='close_btn' onClick={handleClose} />
            </div>

            <ul className='menu-list'>
              <li
                className='a2 active'
                onClick={() => {
                  setIsOpen(false);
                }}
              >
                <span>거래 잔액 확인</span>
                <div className='menu_arrow' />
              </li>
              <li
                className='a4'
                onClick={() => {
                  setIsOpen(false);
                }}
              >
                <span>세금계산서 내역 조회</span>
                <div className='menu_arrow' />
              </li>
              <li
                className='a5'
                onClick={() => {
                  setIsOpen(false);
                }}
              >
                <span>계약 조회</span>
                <div className='menu_arrow' />
              </li>
            </ul>
          </section>

          <div className='flex_end pd-16px'>
            <button className='logout-mo'>로그아웃</button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default HeaderPublish;
