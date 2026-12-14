import { Link } from 'react-router-dom';
import Logo from '../../images/logo_topheader.png';
import styles from '../../publishing/login_header.module.css';
import '../../login.css';
import { useState } from 'react';

const LoginMaster = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <header className={styles.headerContainer}>
        <div className={styles.headerContent}>
          <div className={styles.logoContainer}>
            <Link to="/intro">
              <img src={Logo} alt="태권도장 로고" className={styles.logo} />
            </Link>
          </div>
          <div className={styles.headerRightSection}>
            <p className={styles.accountText}>관장 이메일 계정이 있으신가요?</p>
            <button className="btn btn-light w-80px h-38px">회원 가입</button>
          </div>
        </div>
      </header>
      <div className="login_container">
        <div className="login_wrap">
          <h1>
            관장님 반갑습니다.
            <br />
            로그인 후 이용해주세요.
          </h1>
          <div className="frmlogin_row">
            <label>이메일 로그인</label>
            <input
              type="text"
              className="form-control"
              value="test@assembrix.co.kr"
            />
          </div>
          <div className="frmlogin_row mt-25px">
            <label>비밀번호 입력</label>
            <div className="input-group input">
              <input
                placeholder="8~20자리의 숫자, 영문, 특수문자 조합"
                className="form-control border-end-0"
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value="12334566"
              />
              <span
                className="input-group-text w-46px bg_fff"
                role="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                <img
                  src={
                    showPassword
                      ? `/assets/icons/eye_closed_icon.png`
                      : `/assets/icons/icon_eye.png`
                  }
                  alt={showPassword ? 'Hide password' : 'Show password'}
                />
              </span>
            </div>
          </div>
          <div className="login_error">
            <img src="/assets/icons/icon_alert.png" alt="" />
            이메일/아이디 또는 비밀번호가 올바르지 않습니다.
          </div>
          <button className="btn btn-primary h-46px w-100 mt-30px">
            로그인
          </button>

          <div className="login_links">
            <a href="/#">이메일 찾기</a>
            <a href="/#">비밀번호 찾기</a>
          </div>

          <div className="login_newuser">
            <div>T-nect 계정이 없으신가요?</div>
            <a href="/#">회원가입하러 가기</a>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginMaster;
