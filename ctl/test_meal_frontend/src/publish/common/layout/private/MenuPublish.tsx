import { useState } from 'react';

const MenuPublish = () => {
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const toggleMenu = (menuId: string) => {
    setOpenMenu(openMenu === menuId ? null : menuId);
  };

  return (
    <nav className='web_nav_wrap web'>
      <h1>
        <a href=''>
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
          {/* 사용자 메뉴 - 메인페이지 ~ 승인 처리 */}
          <li className='a1 active'>
            <a>메인페이지</a>
          </li>
          <li className='a2'>
            <a>데일리 리포트</a>
          </li>
          <li className={`a3 sub ${openMenu === 'submenu1' ? 'active' : ''}`}>
            <div
              className='main_menu_article'
              onClick={() => toggleMenu('submenu1')}
            >
              <a>선적서류 관리</a>
              <div className='menu_arrow' />
            </div>
            <ul className='sub_menu_wrap'>
              <li className='sub_menu active'>선적서류 업로드(OCR)</li>
              <li className='sub_menu'>선적서류 내역</li>
            </ul>
          </li>
          <li className='a4'>
            <a>특이사항</a>
          </li>
          <li className='a5'>
            <a>업무 진행 현황</a>
          </li>
          <li className='a6'>
            <a>승인 처리</a>
          </li>

          {/* 통합관리자 메뉴 - 사용자 관리 ~ 업체 관리 */}
          <li className='b1 active'>
            <a>사용자 관리</a>
          </li>
          <li className='b2'>
            <a>공통 룰 관리</a>
          </li>
          <li className='b3'>
            <a>업체 관리</a>
          </li>
        </ul>

        <div className='bottom_wrap'>
          <div className='nav_bottom_contents_wrap'>
            <button className='gnb_b1'>서비스 이용약관</button>
            <button className='gnb_b2'>개인정보 처리방침</button>
          </div>
        </div>
      </div>

      <div className='menu_user_wrap'>
        <span className='user_name'>김이현님</span>
        <button className='logout' aria-label='로그아웃' />
      </div>
    </nav>
  );
};

export default MenuPublish;
