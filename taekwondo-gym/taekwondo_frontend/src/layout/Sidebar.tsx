import React from 'react';
import './Sidebar.css';

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="logo-container">
        <img src="/logo.svg" alt="로고" className="logo" />
        <h1 className="logo-text">사이트 이름</h1>
      </div>
      <nav className="menu-container">
        <ul className="menu-list">
          <li className="menu-item"><a href="/taekwondo_frontend/public">홈</a></li>
          <li className="menu-item"><a href="/about">소개</a></li>
          <li className="menu-item"><a href="/services">서비스</a></li>
          <li className="menu-item"><a href="/contact">연락처</a></li>
        </ul>
      </nav>
    </div>
  );
}

export default Sidebar;