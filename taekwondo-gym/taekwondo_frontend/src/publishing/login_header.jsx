import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '../images/logo_topheader.png';
import styles from './login_header.module.css';

const SignupHeader = () => {
  const navigate = useNavigate();

  return (
    <header className={styles.headerContainer}>
      <div className={styles.headerContent}>
        <div className={styles.logoContainer}>
          <Link to="/intro">
            <img src={Logo} alt="태권도장 로고" className={styles.logo} />
          </Link>
        </div>
        <div className={styles.headerRightSection}>
          <p className={styles.accountText}>관장 이메일 계정이 있으신가요?</p>
          {/* <Link to="/forgotaccount" className={styles.findAccountLink}>
            계정 찾기
          </Link> */}
          <button
            onClick={() => navigate('/login_master')}
            className={styles.loginButton}
          >
            로그인
          </button>
        </div>
      </div>
    </header>
  );
};

export default SignupHeader;
