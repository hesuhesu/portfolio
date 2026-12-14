export const FindIdPublish2 = () => {
  return (
    <>
      <div className="login_container">
        <div className="card card_box">
          <div className="card-body p-0">
            <div className="login_logo"></div>
            <div className="logo_subheading">아이디 찾기</div>
            <div className="logo_caption f-15">
              정보와 일치하는 아이디 입니다.
            </div>
            <div className="verify_textbox">
              <div>
                <span>아이디</span> test123
              </div>
            </div>
            <div className="d-flex align-items-center">
              <button className="btn btn-outline-primary btn_xl w-100">
                비밀번호 찾기
              </button>
              <button className="btn btn-primary btn_xl w-100 ms-5px">
                로그인 하기
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
