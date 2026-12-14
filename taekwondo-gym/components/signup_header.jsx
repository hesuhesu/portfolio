import React from 'react';
import styles from './SignupHeader.module.css';

export default function SignupHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.headerContainer}>
        <div className={styles.logoContainer}>
          <div className={styles.logo}></div>
        </div>
        
        <p className={styles.loginPrompt}>관장 이메일 계정이 있으신가요?</p>
        
        <button className={styles.loginButton}>
          <span className={styles.loginText}>로그인</span>
        </button>
      </div>
    </header>
  );
}