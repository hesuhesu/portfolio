import React from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../images/logo.svg';
import styles from './signup_header.module.css';

const SignupHeader = () => {
  const navigate = useNavigate();
  
  return (
    <header className={styles.headerContainer}>
      <div className={styles.headerContent}>
        <div className={styles.logoContainer}>
          <img src={Logo} alt="태권도장 로고" className={styles.logo} />
        </div>
        <div className={styles.headerRightSection}>
          <p className={styles.accountText}>관장 이메일 계정이 없으신가요?</p>
          <button 
            onClick={() => navigate('/signup')} 
            className="btn btn-light w-80px h-38px"
          >
            회원 가입
          </button>
        </div>
      </div>
    </header>
  );
};

export default SignupHeader;
