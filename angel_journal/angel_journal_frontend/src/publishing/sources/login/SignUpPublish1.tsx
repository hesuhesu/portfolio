import React from 'react';
import TextInputGroupPublish from '../../common/components/input/TextInputGroupPublish';
import PwInputGroupublish from '../../common/components/input/PwInputGroupublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import InputBtnGroupPublish from '../../common/components/input/InputBtnGroupPublish';
import SelectBoxPublish from '../../common/components/selectbox/SelectBoxPublish';

const SignUpPublish1 = () => {
  return (
    <div className='intro_contents_wrap2'>
      <h2>사용자등록</h2>
      <div className='sec_1004bang_info'>
        <h3 className='title underline mb-20px'>천사방 정보 입력</h3>
        <TextInputGroupPublish
          labeltext='아이디'
          Placeholder='천사방 아이디를 입력해주세요.'
        />
        <PwInputGroupublish
          pwLabelText='비밀번호'
          placeholder='천사방 비밀번호를 입력해주세요.'
        />
        <TotalBtnPublish className='color1' btnText='계정인증' />
      </div>
      <div className='guide_text_wrap mb-28px'>
        <div className='guide_icon'></div>
        <p>
          천사일지 사용자등록을 위해서는 천사방 아이디가 필요합니다.
          <br />
          아이디가 없으시면{' '}
          <a href='https://www.1004bang.net/bbs/register.php' target='_blank'>
            천사방
          </a>{' '}
          회원가입을 해주세요.
        </p>
      </div>
      <a
        href='https://www.1004bang.net/bbs/password_lost.php'
        target='_blank'
        className='link_1004bang'
      >
        <span>천사방 ID/PW 찾기</span>
      </a>
      <h3 className='title underline mb-22px'>학교 정보 입력</h3>
      <InputBtnGroupPublish
        labeltext='학교명'
        Placeholder='학교명을 검색해주세요.'
        requiredShow
        btnText='검색'
        btnClass='color2'
      />
      <TextInputGroupPublish labeltext='사업자번호' requiredShow />
      <div className='input_group'>
        <span>
          학교급<span className='required'>*</span>
        </span>
        <SelectBoxPublish />
        <div className='checkbox_wrap'>
          <div className='checkbox_group '>
            <input type='checkbox' className='my_checkbox' id='op1' />
            <label htmlFor='op1' className='login_label'>
              유치원
            </label>
          </div>
          <div className='checkbox_group'>
            <input type='checkbox' className='my_checkbox' id='op2' />
            <label htmlFor='op2' className='login_label'>
              초등학교
            </label>
          </div>
          <div className='checkbox_group'>
            <input type='checkbox' className='my_checkbox' id='op3' />
            <label htmlFor='op3' className='login_label'>
              중학교
            </label>
          </div>
          <div className='checkbox_group'>
            <input type='checkbox' className='my_checkbox' id='op4' />
            <label htmlFor='op4' className='login_label'>
              고등학교
            </label>
          </div>
        </div>
      </div>
      <div className='input_group'>
        <span>
          주소<span className='required'>*</span>
        </span>
        <div className='input_btn_group'>
          <input
            type='text'
            className='my_input postal_code'
            placeholder='우편번호'
          />
          <input
            type='text'
            className='my_input'
            placeholder='주소를 검색해주세요.'
          />
          <button className='input_btn color2'>검색</button>
        </div>
        <input
          type='text'
          className='my_input mt-10px'
          placeholder='상세주소를 입력해주세요.'
        />
      </div>
      <TextInputGroupPublish
        labeltext='보건실 연락처'
        Placeholder='보건실 연락처를 입력해주세요.'
        className='mt-25px'
      />
      <div className='guide_text_wrap mb-30px'>
        <div className='guide_icon'></div>
        <p>
          허위 등록으로 ~~할 경우 ~~(조항) 에 의거하여 처벌 받을 수 있습니다.
          문구 추후 수정 예정
        </p>
      </div>
      <div className='bottom_btns_wrap'>
        <TotalBtnPublish className='line' btnText='돌아가기' />
        <TotalBtnPublish className='color1' btnText='사용자 등록' />
      </div>
    </div>
  );
};

export default SignUpPublish1;
