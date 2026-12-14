export const FindIdPublish3 = () => {
  return (
    <>
      <div className="login_container">
        <div className="card card_box">
          <div className="card-body">
            <div className="login_logo"></div>
            <div className="logo_subheading">아이디 찾기</div>
            <div className="logo_caption f-15">
              정보와 일치하는 아이디가 없습니다.
            </div>
            <div className="d-flex align-items-center">
              <button className="btn btn-back btn_xl w-100">
                <img
                  className="icon_malert me-8px"
                  src={process.env.PUBLIC_URL + '/assets/icons/icon_prev.svg'}
                  alt=""
                />
                뒤로가기
              </button>
              <button className="btn btn-primary btn_xl w-100 ms-5px">
                회원가입
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
