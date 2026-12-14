const MenuPublish = () => {
  return (
    // PC GNB
    <nav className='web_nav_wrap web'>
      <h1>
        <a>
          <img
            alt='logo'
            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/logo-white.svg`}
            className='straumann logo'
          />
        </a>
      </h1>

      <ul className='nav_list'>
        <li className='a1 active'>
          <span>대시보드</span>
          <div className='menu_arrow' />
        </li>
        <li className='a2'>
          <span>거래 잔액 확인</span>
          <div className='menu_arrow' />
        </li>
        <li className='a3'>
          <span>거래 내역 조회</span>
          <div className='menu_arrow' />
        </li>
        <li className='a4'>
          <span>세금계산서 내역 조회</span>
          <div className='menu_arrow' />
        </li>
        {/* 고객 계정은 계약 조회/영업담당자, 통합관리자 계정은 계약 관리 */}
        <li className='a5'>
          <span>계약 관리</span>
          <div className='menu_arrow' />
        </li>
        <li className='a6'>
          <span>게시판</span>
          <div className='menu_arrow' />
        </li>
        {/* 통합관리자 계정용 메뉴 */}
        <li className='b1'>
          <span>사용자 계정 관리</span>
          <div className='menu_arrow' />
        </li>
        <li className='b2'>
          <span>사용자 접속/이용 통계</span>
          <div className='menu_arrow' />
        </li>
        <li className='b3'>
          <span>배너 관리</span>
          <div className='menu_arrow' />
        </li>
      </ul>
    </nav>
  );
};

export default MenuPublish;
