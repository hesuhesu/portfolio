import { useLocation } from 'react-router-dom';
import CustomSelectPublish from '../components/selectbox/CustomSelectPublish';

const HeaderLayoutPublish = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  // 현장명을 숨길 경로 목록
  const hideSiteNamePaths = [
    '/publish/company_management1',
    '/publish/company_management2',
    '/publish/dashboard_lv2',
  ];

  // 현장명 표시 여부 설정 (기본값: true)
  const shouldShowSiteName = !hideSiteNamePaths.some((path) =>
    currentPath.includes(path),
  );

  // CustomSelectPublish를 표시할 경로
  const showCustomSelectPublish = currentPath.includes(
    '/publish/dashboard_lv2',
  );

  // 메뉴 텍스트 설정 함수
  const getMenuText = () => {
    if (currentPath.includes('/publish/mypage')) {
      return { menu1: '마이페이지', menu2: '마이페이지' };
    } else if (currentPath.includes('/publish/material_request')) {
      return { menu1: '지급요청', menu2: '요청 내역' };
    } else if (currentPath.includes('/publish/material_register')) {
      return { menu1: '자재등록(자재 DATA)', menu2: '요청 내역' };
    } else if (currentPath.includes('/publish/purchase_request')) {
      return { menu1: '구매요청', menu2: '요청 내역' };
    } else if (currentPath.includes('/publish/account_management')) {
      return { menu1: '계정관리', menu2: '계정승인' };
    } else if (currentPath.includes('/publish/company_management1')) {
      return { menu1: '회사관리', menu2: '회사목록' };
    } else if (currentPath.includes('/publish/company_management2')) {
      return { menu1: '회사관리', menu2: '회사 상세' };
    } else if (currentPath.includes('/publish/worksite_management1')) {
      return { menu1: '현장관리', menu2: '현장 목록' };
    } else if (currentPath.includes('/publish/worksite_management2')) {
      return { menu1: '현장관리', menu2: '현장 상세' };
    } else if (currentPath.includes('/publish/contact_list')) {
      return { menu1: '문의하기', menu2: '문의내역' };
    } else if (currentPath.includes('/publish/contact_detail')) {
      return { menu1: '문의하기', menu2: '문의 상세' };
    } else if (currentPath.includes('/publish/search_management')) {
      return { menu1: '검색 관리', menu2: '검색 실패 목록' };
    } else if (currentPath.includes('/publish/dashboard_lv1')) {
      return { menu1: '대시보드', menu2: '대시보드' };
    } else if (currentPath.includes('/publish/dashboard_lv2')) {
      return { menu1: '대시보드', menu2: '대시보드' };
    } else if (currentPath.includes('/publish/dashboard_lv3')) {
      return { menu1: '대시보드', menu2: '대시보드' };
    } else {
      return { menu1: '마이페이지', menu2: '마이페이지' };
    }
  };

  const menuText = getMenuText();

  return (
    <header className='web_header'>
      <div className='header_contents_wrap'>
        <article className='left flex_row_center'>
          {showCustomSelectPublish && (
            <CustomSelectPublish
              options={[{ value: 'option1', label: 'AAA현장명' }]}
              // onSelect={handleSelect}
              defaultValue='option1'
              className='w-180px h-30px'
            />
          )}
          {shouldShowSiteName && <b>AAAA현장명</b>}
          <div className='local_nav'>
            <span className='menu1'>{menuText.menu1}</span>
            <span className='menu2'>{menuText.menu2}</span>
          </div>
        </article>
        <article className='right flex_row_center'>
          <button className='alarm on' />
          <span className='user'>이대리님</span>
          <button className='logout'>로그아웃</button>
        </article>
      </div>
    </header>
  );
};

export default HeaderLayoutPublish;
