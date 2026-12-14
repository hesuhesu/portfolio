import { Link } from 'react-router-dom';

export const LoginPublish = () => {
  return (
    <>
      <div className="login_container">
        <div className="card card_box">
          <div className="card-body">
            <div className="login_logo"></div>

            <div className="form-group mb-25px">
              <label className="mb-10px" htmlFor="">
                아이디
              </label>
              <div className="input-group my_inputgroup mb-3px">
                <input
                  type="text"
                  className="form-control"
                  placeholder="아이디를 입력해주세요."
                />
                <div className="input-group-append">
                  <span className="input-group-text">
                    <img
                      src={process.env.PUBLIC_URL + '/assets/icons/ico_id.svg'}
                      alt=""
                    />
                  </span>
                </div>
              </div>
              <small id="" className="form-text text-danger f-14 f-regular">
                아이디를 입력해주세요.
              </small>
            </div>
            <div className="form-group my_inputgroup mb-15px">
              <label className="mb-10px" htmlFor="">
                비밀번호
              </label>
              <div className="input-group my_inputgroup mb-3px">
                <input
                  type="text"
                  className="form-control"
                  placeholder="비밀번호를 입력해주세요."
                />
                <div className="input-group-append">
                  <span className="input-group-text">
                    <img
                      src={process.env.PUBLIC_URL + '/assets/icons/ico_pw.svg'}
                      alt=""
                    />
                  </span>
                </div>
              </div>
              <small id="" className="form-text text-danger f-14 f-regular">
                비밀번호를 입력해주세요.
              </small>
            </div>
            <div className="form-check mb-25px">
              <input
                className="form-check-input"
                type="checkbox"
                value=""
                id="flexCheckDefault1"
                checked
              />
              <label className="form-check-label" htmlFor="flexCheckDefault1">
                아이디 저장
              </label>
            </div>
            <button className="btn btn-primary btn_xl w-100 mb-12px">
              로그인
            </button>
            <div className="btn_links">
              <Link to="/#link-1">아이디 찾기</Link>
              <Link to="/#link-2">아이디 찾기</Link>
              <Link to="/#link-3">회원가입하기</Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
