import React, { useState } from 'react';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import TextInputGroupPublish from '../../common/components/input/TextInputGroupPublish';
import PwInputGroupublish from '../../common/components/input/PwInputGroupublish';

const LoginPublish = () => {
  return (
    <>
      <p className='login_info_text'>
        25년을 함께 해온 보건교사의 동반자 천사방과 함께 하는 천사일지
        <br />
        보건교사 출신 CEO가 철저한 보안으로 믿음을, 기능 강화로 편리함을,
        <br />
        평생 무료 제공으로 선생님의 업무 경감에 최선을 다하겠습니다.
      </p>
      <div className='intro_contents_wrap login'>
        <TextInputGroupPublish
          labeltext='아이디'
          Placeholder='아이디를 입력해주세요.'
        />
        <PwInputGroupublish
          className='mb-30px'
          pwLabelText='비밀번호'
          placeholder='비밀번호를 입력해주세요.'
        />
        <TotalBtnPublish btnText='로그인' />
        <div className='checkbox_group mt-25px mb-25px'>
          <input type='checkbox' className='my_checkbox' id='autologin' />
          <label htmlFor='autologin' className='login_label'>
            자동로그인
          </label>
        </div>
        <div className='find_wrap'>
          <button>아이디 찾기</button>
          <button>비밀번호 찾기</button>
        </div>
      </div>
      <div className='bottom_guide_wrap'>
        <span>천사일지는 사용자등록 후 사용 가능합니다.</span>
        <button>사용자등록</button>
      </div>
    </>
  );
};

export default LoginPublish;
