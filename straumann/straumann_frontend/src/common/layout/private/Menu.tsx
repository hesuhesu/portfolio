import { useAtomValue } from 'jotai';
import { useLocation } from 'react-router-dom';
import useGoToNavigation from '../../hooks/useGoToNavigation';
import { jwtInfo } from '../../state';
import { canAccessAdminMenu, isVendor } from '../../utils/role';

const Menu = () => {
  const jwt = useAtomValue(jwtInfo);
  const { goToNavigation } = useGoToNavigation();

  const location = useLocation();
  const currentPath = location.pathname;

  // 경로 매핑 함수 -> 매 프로젝트 마다 기준점이 다를 수 있어 수정 필요
  const getActiveClass = (path: string) => {
    return currentPath.includes(`/${path}`) ? 'active' : '';
  };

  const vendorUser = isVendor(jwt?.role);

  return (
    // PC GNB
    <nav className='web_nav_wrap web'>
      <h1>
        <a>
          <img
            alt='logo'
            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/logo-white.svg`}
            className='straumann logo'
            onClick={() => goToNavigation('dashboard', {}, false)}
          />
        </a>
      </h1>

      <ul className='nav_list'>
        <li
          className={`a1 ${getActiveClass('dashboard')}`}
          onClick={() => goToNavigation('dashboard', {}, false)}
        >
          <span>대시보드</span>
          <div className='menu_arrow' />
        </li>
        <li
          className={`a2 ${getActiveClass('balance')}`}
          onClick={() => goToNavigation('balance', {}, false)}
        >
          <span>거래 잔액 확인</span>
          <div className='menu_arrow' />
        </li>
        <li
          className={`a3 ${getActiveClass('transaction')}`}
          onClick={() => goToNavigation('transaction', {}, false)}
        >
          <span>거래 내역 조회</span>
          <div className='menu_arrow' />
        </li>
        <li
          className={`a4 ${getActiveClass('tax')}`}
          onClick={() => goToNavigation('tax', {}, false)}
        >
          <span>세금계산서 내역 조회</span>
          <div className='menu_arrow' />
        </li>
        {/* 고객은 계약 조회 / 통합관리자·영업 스태프는 계약 관리 */}
        <li
          className={`a5 ${getActiveClass(vendorUser ? 'contract/search' : 'contract/management')}`}
          onClick={() =>
            goToNavigation(
              vendorUser ? 'contract/search' : 'contract/management',
              {},
              false,
            )
          }
        >
          <span>계약 {vendorUser ? '조회' : '관리'}</span>
          <div className='menu_arrow' />
        </li>
        <li
          className={`a6 ${getActiveClass('board')}`}
          onClick={() => goToNavigation('board', {}, false)}
        >
          <span>게시판</span>
          <div className='menu_arrow' />
        </li>
        {/* 통합관리자 계정용 메뉴 */}
        {canAccessAdminMenu(jwt?.role) && (
          <>
            <li
              className={`b1 ${getActiveClass('user/account')}`}
              onClick={() => goToNavigation('user/account/customer', {}, false)}
            >
              <span>사용자 계정 관리</span>
              <div className='menu_arrow' />
            </li>
            <li
              className={`b2 ${getActiveClass('user/connection')}`}
              onClick={() => goToNavigation('user/connection', {}, false)}
            >
              <span>사용자 접속/이용 통계</span>
              <div className='menu_arrow' />
            </li>
            <li
              className={`b3 ${getActiveClass('banner')}`}
              onClick={() => goToNavigation('banner', {}, false)}
            >
              <span>배너 관리</span>
              <div className='menu_arrow' />
            </li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Menu;
