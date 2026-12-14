import React from 'react';
import { Tab, Tabs } from 'react-bootstrap';
import TextInputGroupPublish from '../../common/components/input/TextInputGroupPublish';
import InputBtnGroupPublish from '../../common/components/input/InputBtnGroupPublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';

const FindPwPublish1 = () => {
  return (
    <>
      <div className='intro_contents_wrap2'>
        <h2>비밀번호 찾기</h2>
        <Tabs defaultActiveKey='휴대폰 번호로 찾기' className='my_intro_tabs'>
          <Tab eventKey='휴대폰 번호로 찾기' title='휴대폰 번호로 찾기'>
            <div className='tab-content'>
              <TextInputGroupPublish
                labeltext='아이디'
                Placeholder='아이디를 입력해주세요.'
              />
              <TextInputGroupPublish
                labeltext='이름'
                Placeholder='이름을 입력해주세요.'
              />
              <InputBtnGroupPublish
                labeltext='휴대전화'
                Placeholder='- 없이 입력'
                btnClass='color2'
                btnText='인증번호 받기'
              />
              <TextInputGroupPublish
                labeltext='인증번호'
                Placeholder='6자리를 입력해주세요.'
              />
              <div className='bottom_btns_wrap'>
                <TotalBtnPublish className='line' btnText='돌아가기' />
                <TotalBtnPublish className='color1' btnText='비밀번호 찾기' />
              </div>
            </div>
          </Tab>
          <Tab eventKey='이메일 주소로 찾기' title='이메일 주소로 찾기'>
            <div className='tab-content'>
              <TextInputGroupPublish
                labeltext='아이디'
                Placeholder='아이디를 입력해주세요.'
              />
              <TextInputGroupPublish
                labeltext='이름'
                Placeholder='이름을 입력해주세요.'
              />
              <InputBtnGroupPublish
                labeltext='이메일'
                Placeholder='email@email.com'
                btnClass='color2'
                btnText='인증번호 받기'
              />
              <TextInputGroupPublish
                labeltext='인증번호'
                Placeholder='6자리를 입력해주세요.'
              />
              <div className='bottom_btns_wrap'>
                <TotalBtnPublish className='line' btnText='돌아가기' />
                <TotalBtnPublish className='color1' btnText='비밀번호 찾기' />
              </div>
            </div>
          </Tab>
        </Tabs>
      </div>
    </>
  );
};

export default FindPwPublish1;
