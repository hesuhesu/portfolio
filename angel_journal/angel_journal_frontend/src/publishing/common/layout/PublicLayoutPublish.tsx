import React from 'react';
import { Outlet } from 'react-router-dom';

const PublicLayoutPublish = () => {
  return (
    <div className='intro_page_wrap'>
      <div className='intro_contents_sec'>
        <div className='logo_wrap'>
          <img
            alt='logo'
            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/logo.svg`}
            className='intro_logo_img'
          />
          <span>학교 보건 기록 시스템</span>
        </div>
        <Outlet />
      </div>
      <div className='customer_info_wrap'>
        <span>고객센터</span>
        <span>1004bangnet@naver.com</span>
        <span>070-7725-1007 </span>
      </div>
    </div>
  );
};

export default PublicLayoutPublish;
