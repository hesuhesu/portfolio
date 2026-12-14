const WebNavLayoutPublish = () => {
  return (
    <nav className='web_nav_wrap'>
      <h1>
        <a href=''>
          이대리의
          <br />
          자재 요청 관리
        </a>
      </h1>
      {/* 사용자 웹 - LV4, LV5 */}
      <ul className='nav_ver1'>
        <li className='a1'>
          <a href=''>
            <span>대시보드</span>
          </a>
        </li>
        <li className='a2'>
          <a href=''>
            <span>홍보페이지</span>
          </a>
        </li>
        <li className='a3'>
          <a href=''>
            <span>지급 요청</span>
          </a>
        </li>
        <li className='a4'>
          <a href=''>
            <span>구매 요청</span>
          </a>
        </li>
        <li className='a5 active'>
          <a href=''>
            <span>마이페이지</span>
          </a>
        </li>
        <li className='a6'>
          <a href=''>
            <span>현장 관리</span>
          </a>
        </li>
        <li className='a7'>
          <a href=''>
            <span>문의하기</span>
          </a>
        </li>
      </ul>

      {/* 관리자 웹 LV2, LV3 */}
      {/* <ul className="nav_ver2">
            <li className="b1">
              <a href="">
                <span>대시보드</span>
              </a>
            </li>
            <li className="b2">
              <a href="">
                <span>계정관리</span>
              </a>
            </li>
            <li className="b3">
              <a href="">
                <span>회사관리</span>
              </a>
            </li>
            <li className="b4">
              <a href="">
                <span>현장관리</span>
              </a>
            </li>
            <li className="b5">
              <a href="">
                <span>자재등록</span>
              </a>
            </li>
            <li className="b6 active">
              <a href="">
                <span>지급 요청</span>
              </a>
            </li>
            <li className="b7">
              <a href="">
                <span>구매 요청</span>
              </a>
            </li>
            <li className="b8">
              <a href="">
                <span>문의하기</span>
              </a>
            </li>
          </ul> */}

      {/* 통합관리자 LV1 */}
      {/* <ul className="nav_ver3">
            <li className="c1">
              <a href="">
                <span>대시보드</span>
              </a>
            </li>
            <li className="c2">
              <a href="">
                <span>계정관리</span>
              </a>
            </li>
            <li className="c3">
              <a href="">
                <span>회사관리</span>
              </a>
            </li>
            <li className="c4">
              <a href="">
                <span>문의관리</span>
              </a>
            </li>
            <li className="c5">
              <a href="">
                <span>검색 관리</span>
              </a>
            </li>
            <li className="c6">
              <a href="">
                <span>Test LV2</span>
              </a>
            </li>
          </ul> */}
    </nav>
  );
};

export default WebNavLayoutPublish;
