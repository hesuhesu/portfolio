import { useLocation } from 'react-router-dom';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';

const Success = () => {
  const { goToNavigation } = useGoToNavigation();
  const location = useLocation();
  const foundId = location.state?.foundId || 'default value'; // 기본값 설정

  return (
    <>
      <div className="login_container">
        <div className="card card_box">
          <div className="card-body p-0">
            <div className="login_logo pointer"></div>
            <div className="logo_subheading">아이디 찾기</div>
            <div className="logo_caption f-15">
              정보와 일치하는 아이디 입니다.
            </div>
            <div className="verify_textbox">
              <div>
                <span>아이디</span> {foundId}
              </div>
            </div>
            <div className="d-flex align-items-center">
              <button
                className="btn btn-outline-primary btn_xl w-100"
                onClick={() => goToNavigation('login/find_password', {}, false)}
              >
                비밀번호 찾기
              </button>
              <button
                className="btn btn-primary btn_xl w-100 ms-5px"
                onClick={() => goToNavigation('login', {}, false)}
              >
                로그인 하기
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Success;
