import React from 'react';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import TextInputGroupPublish from '../../common/components/input/TextInputGroupPublish';
import PwInputGroupublish from '../../common/components/input/PwInputGroupublish';

const FindPwPublish2 = () => {
  return (
    <>
      <div className='intro_contents_wrap2'>
        <h2>비밀번호 찾기</h2>
        <p className='find_success_text'>
          해당 아이디 <b>hongkildong</b>의 비밀번호를 재설정 해주세요.
        </p>
        <PwInputGroupublish
          pwLabelText='신규 비밀번호'
          placeholder='신규 비밀번호를 입력해주세요.'
        />
        <PwInputGroupublish
          pwLabelText='비밀번호 확인'
          placeholder='신규 비밀번호를 다시 입력해주세요.'
        />
        <div className='bottom_btns_wrap'>
          <TotalBtnPublish className='line' btnText='돌아가기' />
          <TotalBtnPublish className='color1' btnText='비밀번호 재설정' />
        </div>
      </div>
    </>
  );
};

export default FindPwPublish2;
