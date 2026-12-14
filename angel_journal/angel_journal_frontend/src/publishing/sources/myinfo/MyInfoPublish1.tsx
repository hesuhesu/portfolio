import React from 'react';
import PwInputGroupublish from '../../common/components/input/PwInputGroupublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';

const MyInfoPublish1 = () => {
  return (
    <main className='myinfo_wrap'>
      <div className='myinfo_contents_wrap'>
        <div className='logo_wrap'>
          <img
            alt='logo'
            src={`${import.meta.env.VITE_URL_PATH}/assets/icons/logo.svg`}
            className='intro_logo_img'
          />
          <span>학교 보건 기록 시스템</span>
        </div>
        <div className='myinfo_contents'>
          <h2>내 정보 확인</h2>
          <p className='myinfo_text'>
            내 정보 확인을 위해 비밀번호를 입력해주세요.
          </p>
          <PwInputGroupublish
            className='mb-30px'
            pwLabelText='비밀번호'
            placeholder='비밀번호를 입력해주세요.'
            showErrorText
          />
        </div>
        <TotalBtnPublish btnText='확인' className='color1 h-46px' />
      </div>
    </main>
  );
};

export default MyInfoPublish1;
