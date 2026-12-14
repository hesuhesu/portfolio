import { useState } from 'react';
import LoginBtnPublish from '../../common/components/button/LoginBtnPublish';
import PublicTitlePublish from '../../common/components/title/PublicTitlePublish';

const LoginPublish4 = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);

  return (
    <>
      <PublicTitlePublish publicTitle='비밀번호 찾기' />
      <div className='input_wrap mb-24px'>
        <p className='input_label'>아이디</p>
        <input
          type='text'
          className='my_input login'
          placeholder='아이디(고객 코드)를 입력해 주세요.'
        />
      </div>
      <div className='input_wrap mb-24px'>
        <p className='input_label'>이메일</p>
        <div className='input-group'>
          <input
            type='email'
            className='my_input input-btn'
            placeholder='이메일을 입력해 주세요.'
          />
          <button className='code_btn'>인증요청</button>
        </div>
      </div>
      <div className='input_wrap mb-24px'>
        <div className='flex_row_between_center'>
          <p className='input_label'>인증번호</p>
          <span className='code_time'>03:32</span>
        </div>
        <div className='input-group'>
          <input
            type='text'
            className='my_input input-btn'
            placeholder='인증번호를 입력해 주세요.'
          />
          <button className='code_btn'>인증확인</button>
        </div>
      </div>

      <div className='input_wrap mb-24px'>
        <p className='input_label'>
          비밀번호<span className='required'>*</span>
        </p>
        <div className='input-group'>
          <input
            className='my_input login pw'
            type={showPassword ? 'text' : 'password'}
            placeholder='비밀번호를 입력해 주세요.'
          />
          <span
            className='pw_icon'
            role='button'
            onClick={() => setShowPassword(!showPassword)}
          >
            <img
              src={
                showPassword
                  ? `${
                      import.meta.env.VITE_URL_PATH
                    }/assets/icons/pw-closed-icon.svg`
                  : `${
                      import.meta.env.VITE_URL_PATH
                    }/assets/icons/pw-open-icon.svg`
              }
              alt={showPassword ? 'Hide password' : 'Show password'}
            />
          </span>
        </div>
      </div>

      <div className='input_wrap mb-24px'>
        <p className='input_label'>
          비밀번호 확인<span className='required'>*</span>
        </p>
        <div className='input-group'>
          <input
            className='my_input login pw'
            type={showPassword2 ? 'text' : 'password'}
            placeholder='비밀번호를 확인해 주세요.'
          />
          <span
            className='pw_icon'
            role='button'
            onClick={() => setShowPassword2(!showPassword2)}
          >
            <img
              src={
                showPassword2
                  ? `${
                      import.meta.env.VITE_URL_PATH
                    }/assets/icons/pw-closed-icon.svg`
                  : `${
                      import.meta.env.VITE_URL_PATH
                    }/assets/icons/pw-open-icon.svg`
              }
              alt={showPassword2 ? 'Hide password' : 'Show password'}
            />
          </span>
        </div>
      </div>

      <div className='flex_row_center w-100 g-8px'>
        <LoginBtnPublish className='grey1 back' btnText='돌아가기' />
        <LoginBtnPublish className='color1' btnText='비밀번호 변경' />
      </div>
    </>
  );
};

export default LoginPublish4;
