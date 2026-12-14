import React from 'react';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';

const FindIdPublish2 = () => {
  return (
    <>
      <div className='intro_contents_wrap2'>
        <h2>아이디 찾기</h2>
        <p className='find_success_text'>
          회원님의 아이디는 아래와 같습니다.
          <br />
          비밀번호를 잊으셨다면,
          <br />
          비밀번호 찾기 버튼을 눌러 비밀번호를 찾아주세요.
        </p>
        <div className='find_result_wrap'>
          <span>Hongkildong</span>
        </div>
        <div className='bottom_btns_wrap'>
          <TotalBtnPublish className='line' btnText='비밀번호 찾기' />
          <TotalBtnPublish className='color1' btnText='로그인하기' />
        </div>
      </div>
    </>
  );
};

export default FindIdPublish2;
