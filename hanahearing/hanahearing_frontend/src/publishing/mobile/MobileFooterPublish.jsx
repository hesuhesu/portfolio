export const MobileFooterPublish = (props) => {
  return (
    <>
      <div className="mobile_footer_wrapper">
        <div className="d-flex">
          <div className="footer_info">
            <div>
              <span>상호명</span>(주)하나히어링
            </div>
            <div>
              <span>사업자등록번호</span>326-87-03287
            </div>
            <div>
              <span>연락처</span>02-3288-9305
            </div>
            <div>
              <span>사업장 주소</span>서울특별시 강남구 테헤란로 111,
              8층(역삼동, 준경타워)
            </div>
            <div>
              <span>대표자명</span>강동훈
            </div>
          </div>
          <div className="terms_privacy_links">
            <a href="/#">이용약관</a>
            <a className="f-semibold color-222" href="/#">
              개인정보제공방침
            </a>
          </div>
        </div>
        {/* <img
          src={process.env.PUBLIC_URL + '/assets/images/logo_gray.svg'}
          alt=""
        /> */}
      </div>
    </>
  );
};
