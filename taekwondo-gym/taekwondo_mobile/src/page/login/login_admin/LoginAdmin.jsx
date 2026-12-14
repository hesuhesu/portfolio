import { Link } from 'react-router-dom';
import styles from '../../publishing/login_header.module.css';
import '../../login.css';
import { useState } from 'react';

const LoginAdmin = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <header className={styles.headerContainer}>
        <div className={styles.headerContent}>
          <div className={styles.logoContainer}>
            <Link to="/intro">
              <img
                src={'/assets/images/logo_header2.png'}
                alt="태권도장 로고"
              />
            </Link>
          </div>
          <div className={styles.headerRightSection}>
            <p className={styles.accountText}>
              관장 이메일 로그인을 하시겠습니까?
            </p>
            <button className="btn btn-primary w-64px h-38px">로그인</button>
          </div>
        </div>
      </header>
      <div className="login_container">
        <div className="login_wrap">
          <h1>
            관리자님 반갑습니다.
            <br />
            로그인 후 이용해주세요.
          </h1>
          <div className="frmlogin_row">
            <label>아이디 로그인</label>
            <input
              placeholder="이메일을 입력"
              type="text"
              className="form-control"
            />
          </div>
          <div className="frmlogin_row mt-25px">
            <label>비밀번호 입력</label>
            <div className="input-group input">
              <input
                placeholder="비밀번호를 입력"
                className="form-control border-end-0"
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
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

          <button className="btn btn-primary h-46px w-100 mt-30px" disabled>
            로그인
          </button>

          <div className="login_links">
            <a href="/#">아이디 찾기</a>
            <a href="/#">비밀번호 찾기</a>
          </div>

          <div className="login_newadmin">
            <h3>관리자 사범 아이디가 없으신가요?</h3>
            <p>
              관리자/사범 아이디는 <span>관장(최고 관리자)</span>만 생성할 수
              있는 계정입니다.
              <br />
              계정이 필요하신 경우, 담당 관장 또는 최고 관리자에게 연락하여,
              관리자/사범으로 등록해 주시고, 아이디를 생성한 후 계정을 공유해
              달라고 요청해 주세요.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default LoginAdmin;
