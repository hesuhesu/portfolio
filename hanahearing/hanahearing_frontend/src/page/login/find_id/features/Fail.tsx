import useGoToNavigation from '../../../../common/hooks/useGoNavigation';

const Fail = () => {
  const { goToNavigation } = useGoToNavigation();
  return (
    <>
      <div className="login_container">
        <div className="card card_box">
          <div className="card-body">
            <div
              className="login_logo pointer"
              onClick={() => goToNavigation('login', {}, false)}
            ></div>
            <div className="logo_subheading">아이디 찾기</div>
            <div className="logo_caption f-15">
              정보와 일치하는 아이디가 없습니다.
            </div>
            <div className="d-flex align-items-center">
              <button
                className="btn btn-back btn_xl w-100"
                onClick={() => goToNavigation('login/find_id', {}, false)}
              >
                <img
                  className="icon_malert me-8px"
                  src={process.env.PUBLIC_URL + '/assets/icons/icon_prev.svg'}
                  alt=""
                />
                뒤로가기
              </button>
              <button
                className="btn btn-primary btn_xl w-100 ms-5px"
                onClick={() => goToNavigation('login/member_term', {}, false)}
              >
                회원가입
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Fail;
