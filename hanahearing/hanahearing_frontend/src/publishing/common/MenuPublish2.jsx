export const MenuPublish2 = () => {
  const handleMenuClick = (e) => {
    e.preventDefault();
    const activeItem = document.querySelector('.nav-list li.active');
    if (activeItem) {
      activeItem.classList.remove('active');
    }
    e.currentTarget.classList.add('active');
  };

  return (
    <div className="nav-list">
      <ul>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu2a">대시보드</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu2b">주문조회</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu2c is_parent">상품관리</div>
          </a>
          <ul>
            <li>
              <a href="javascript:void(0)">상품관리</a>
            </li>
            <li>
              <a href="javascript:void(0)">상품 분류</a>
            </li>
          </ul>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu2d">입고조회</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu2e">판매조회</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu2f">수리조회</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu2g">반품조회</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu2h">가맹점관리</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu2i is_parent">예치금/후입금</div>
          </a>
          <ul>
            <li>
              <a href="javascript:void(0)">예치금 조회</a>
            </li>
            <li>
              <a href="javascript:void(0)">후입금 조회</a>
            </li>
          </ul>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu2j">청구서 관리</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu2k">계정관리</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu2l">세금계산서 발급조회</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu2m">마진율 관리</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu2n">통계</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu2o is_parent">게시판</div>
          </a>
          <ul>
            <li>
              <a href="javascript:void(0)">공지사항</a>
            </li>
            <li>
              <a href="javascript:void(0)">설문조사</a>
            </li>
            <li>
              <a href="javascript:void(0)">자료실</a>
            </li>
            <li>
              <a href="javascript:void(0)">1:1문의</a>
            </li>
          </ul>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu2r">본부 처리 내역</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu2p">설정</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu2s">청취기록 문항 관리</div>
          </a>
        </li>
      </ul>
    </div>
  );
};
