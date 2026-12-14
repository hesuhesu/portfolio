import React from 'react';
import Sidebar from './Sidebar';
import MainContent from './MainContent';
import Header from './Header';
import './Layout.css';

function Layout({ children }) {
  return (
    <div className="layout">
      <Header />
      <div className="layout-content">
        {/* <Sidebar /> */}
        <MainContent>
          {children}
        </MainContent>
      </div>
    </div>
  );
}

export default Layout;