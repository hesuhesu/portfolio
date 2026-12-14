import React from 'react';

const FooterPublish = () => {
  return (
    <footer className='footer_wrap'>
      <div className='footer_contents_wrap'>
        <div className='f-left-sec'>
          <span>
            <b>고객센터</b>T.070-7725-1007
          </span>
          <span>
            <b>이메일</b>1004bangnet@naver.com
          </span>
          <p className='f-copy'>
            Copyright © (주)힐링샘. All rights reserved.
          </p>
        </div>
        <div className='f-right-sec'>
          <div className='f-logo1'>
            <img
              alt='logo'
              src={`${import.meta.env.VITE_URL_PATH}/assets/images/footer-logo.png`}
              className='intro_logo_img'
            />
          </div>
          <div className='f-logo2'>
            <img
              alt='logo'
              src={`${import.meta.env.VITE_URL_PATH}/assets/images/footer-logo2.png`}
              className='intro_logo_img'
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterPublish;
