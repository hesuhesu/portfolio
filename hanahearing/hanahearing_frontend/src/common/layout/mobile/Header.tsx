import { useEffect, useRef } from 'react';
import useGoToNavigation from '../../hooks/useGoNavigation';
import { useModal } from '../../hooks/useModal';
import { useResetData } from '../../hooks/useResetData';
import Alert from '../../mod/Alert';
import MyInfo from '../../mod/MyInfo';

interface HeaderProps {
  location?: boolean;
  isAlarm: number;
  setIsAlarm: (value: number) => void;
}

export const Header = (props: HeaderProps) => {
  const { goToNavigation } = useGoToNavigation();
  const { handleModal } = useModal();
  const { resetData } = useResetData();

  const handleLogout = () => {
    resetData();
    // 즉시 페이지 이동하여 불필요한 API 호출 및 컴포넌트 리렌더링 에러 방지
    const loginPath = (process.env.PUBLIC_URL || '') + '/login';
    window.location.href = loginPath;
  };

  const handleAlarm = () => {
    handleModal({
      isOpen: true,
      className: 'my_modal modal_alarm',
      title: '내 알림',
      contents: <Alert setIsAlarm={props.setIsAlarm} />,
      modalSize: 'md',
      type: '',
      depth: 4,
    });
  };

  const handleMyInfo = () => {
    handleModal({
      isOpen: true,
      className: 'my_modal modal_alarm',
      title: '내 정보',
      contents: <MyInfo />,
      type: '',
      depth: 3,
    });
  };

  // 모바일 메뉴 외부 클릭 감지
  const menuRef = useRef<HTMLDivElement | null>(null);
  const checkboxRef = useRef<HTMLInputElement | null>(null);
  const labelRef = useRef<HTMLLabelElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target as Node) &&
        !labelRef.current?.contains(e.target as Node)
      ) {
        checkboxRef.current!.checked = false;
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  const closeMenu = () => {
    if (checkboxRef.current) {
      checkboxRef.current.checked = false;
    }
  };

  return (
    <>
      <div className="mobile_header_container">
        <div className="mobile_header_left">
          <nav>
            <input type="checkbox" id="icon" ref={checkboxRef} />
            <label htmlFor="icon" ref={labelRef}>
              <span></span>
              <span></span>
              <span></span>
            </label>
            <div
              id="header"
              className="nav-list"
              style={{ backgroundColor: '#1C2E5E' }}
              ref={menuRef}
            >
              <img
                src={process.env.PUBLIC_URL + '/assets/images/logo_wh.svg'}
                alt="logo image"
                className="logo-mobile"
              />
              <ul>
                <li
                  onClick={() => {
                    goToNavigation('mobile/dashboard', {}, false);
                    closeMenu();
                  }}
                >
                  <a>
                    <div className="menu menu1c" style={{ color: '#FFFFFF' }}>
                      대시보드
                    </div>
                  </a>
                </li>
                <li
                  onClick={() => {
                    goToNavigation('mobile/customer/management', {}, false);
                    closeMenu();
                  }}
                >
                  <a>
                    <div className="menu menu1b" style={{ color: '#FFFFFF' }}>
                      고객 관리
                    </div>
                  </a>
                </li>
                <li
                  onClick={() => {
                    goToNavigation('mobile/order/management', {}, false);
                    closeMenu();
                  }}
                >
                  <a>
                    <div className="menu menu1d" style={{ color: '#FFFFFF' }}>
                      주문 관리
                    </div>
                  </a>
                </li>
                <li
                  onClick={() => {
                    goToNavigation('mobile/bill/search/invoice', {}, false);
                    closeMenu();
                  }}
                >
                  <a>
                    <div className="menu menu1a" style={{ color: '#FFFFFF' }}>
                      청구서 관리
                    </div>
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>
        <div className="header_right">
          <div className="header_buttons">
            {/* <button className="nav-link" style={{ cursor: 'default' }}>
              <img
                src={
                  props.isAlarm > 0
                    ? process.env.PUBLIC_URL +
                      '/assets/icons/ico_alarm_active.svg'
                    : process.env.PUBLIC_URL + '/assets/icons/ico_alarm.svg'
                }
                alt=""
                onClick={handleAlarm}
                style={{ cursor: 'pointer' }}
              />
            </button> */}
            <button className="nav-link" style={{ cursor: 'default' }}>
              <img
                src={process.env.PUBLIC_URL + '/assets/icons/ico_mypage.svg'}
                alt=""
                className="pointer"
                onClick={handleMyInfo}
                style={{ cursor: 'pointer' }}
              />
            </button>
            <button className="nav-link">
              <img
                className="pointer"
                onClick={handleLogout}
                src={process.env.PUBLIC_URL + '/assets/icons/ico_logout.svg'}
                alt=""
              />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
