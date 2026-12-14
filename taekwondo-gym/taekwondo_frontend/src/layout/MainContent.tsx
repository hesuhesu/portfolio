import React from 'react';
import Header from './Header';
import './MainContent.css';

function MainContent({ children }) {
  return (
    <div className="main-content">
      <Header />
      <main className="content-area">
        {children}
      </main>
    </div>
  );
}

export default MainContent;