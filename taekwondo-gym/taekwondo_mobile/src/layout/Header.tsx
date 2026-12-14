import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="logo">
        {/* SVG 로고 */}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#2B73FB" />
          <path d="M2 17L12 22L22 17" stroke="#2B73FB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M2 12L12 17L22 12" stroke="#2B73FB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="header-content">
        <p className="header-text">관장 이메일 계정이 없으신가요?</p>
        <button className="signup-button">회원 가입</button>
      </div>
    </header>
  );
}

export default Header;