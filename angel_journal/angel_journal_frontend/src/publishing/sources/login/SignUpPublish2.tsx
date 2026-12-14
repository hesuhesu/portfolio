import React from 'react';
import TextInputGroupPublish from '../../common/components/input/TextInputGroupPublish';
import PwInputGroupublish from '../../common/components/input/PwInputGroupublish';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import InputBtnGroupPublish from '../../common/components/input/InputBtnGroupPublish';
import SelectBoxPublish from '../../common/components/selectbox/SelectBoxPublish';

const SignUpPublish2 = () => {
  return (
    <div className='intro_contents_wrap2'>
      <h2>사용자등록</h2>
      <div className='sec_1004bang_account'>
        <span>선생님의 천사방 계정이 확인되었습니다.</span>
        <h5>
          ID<b>Hongkildong</b>
        </h5>
      </div>

      <h3 className='title underline mb-22px'>학교 정보 입력</h3>
      <InputBtnGroupPublish
        labeltext='학교명'
        Placeholder='학교명을 검색해주세요.'
        requiredShow
        btnText='검색'
        btnClass='color2'
      />
      <TextInputGroupPublish
        labeltext='사업자번호'
        requiredShow
        disabled
        Placeholder='123456789'
      />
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
      <div className='bottom_btns_wrap'>
        <TotalBtnPublish className='line' btnText='돌아가기' />
        <TotalBtnPublish className='color1' btnText='사용자 등록' />
      </div>
    </div>
  );
};

export default SignUpPublish2;
