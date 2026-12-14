export const MenuPublish = () => {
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
            <div className="menu menu1a">대시보드</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu1b is_parent">고객관리</div>
          </a>
          <ul>
            <li>
              <a href="javascript:void(0)">고객조회</a>
            </li>
            <li>
              <a href="javascript:void(0)">중복고객병합</a>
            </li>
            <li>
              <a href="javascript:void(0)">고객자료 업로드</a>
            </li>
          </ul>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu1c">일정관리</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu1d">주문관리</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu1e">상품조회</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu1f">입고관리</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu1g">판매관리</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu1h">수리관리</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu1i">반품관리</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu1j">체험착용관리</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu1k">SMS 관리</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu1l is_parent">예치금/후입금</div>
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
            <div className="menu menu1m">청구서/명세서 조회</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu1n">의료보험 급여 현황</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu1o">계정수락</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu1p">인센티브조회</div>
          </a>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu1q is_parent">매출입관리</div>
          </a>
          <ul>
            <li>
              <a href="javascript:void(0)">매출입현황</a>
            </li>
            <li>
              <a href="javascript:void(0)">매입관리</a>
            </li>
          </ul>
        </li>
        <li onClick={handleMenuClick}>
          <a href="javascript:void(0)">
            <div className="menu menu1r is_parent">게시판</div>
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
      </ul>
    </div>
  );
};
