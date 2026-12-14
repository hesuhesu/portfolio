import { useState } from 'react';
import LoginBtnPublish from '../../common/components/button/LoginBtnPublish';
import PublicTitlePublish from '../../common/components/title/PublicTitlePublish';

const LoginPublish3 = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const [showPassword3, setShowPassword3] = useState(false);

  return (
    <>
      <PublicTitlePublish publicTitle='비밀번호 등록' />
      <div className='input_wrap mb-24px'>
        <p className='input_label'>아이디</p>
        <span>idididid영업담당자일때비밀번호등록</span>
      </div>
      <div className='input_wrap mb-24px'>
        <p className='input_label'>
          현재 비밀번호<span className='required'>*</span>
        </p>
        <div className='input-group'>
          <input
            className='my_input login pw'
            type={showPassword ? 'text' : 'password'}
            placeholder='현재 비밀번호를 입력해 주세요.'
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
          비밀번호<span className='required'>*</span>
        </p>
        <div className='input-group'>
          <input
            className='my_input login pw'
            type={showPassword2 ? 'text' : 'password'}
            placeholder='비밀번호를 입력해 주세요.'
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

      <div className='input_wrap mb-24px'>
        <p className='input_label'>
          비밀번호 확인<span className='required'>*</span>
        </p>
        <div className='input-group'>
          <input
            className='my_input login pw'
            type={showPassword3 ? 'text' : 'password'}
            placeholder='비밀번호를 확인해 주세요.'
          />
          <span
            className='pw_icon'
            role='button'
            onClick={() => setShowPassword3(!showPassword3)}
          >
            <img
              src={
                showPassword3
                  ? `${
                      import.meta.env.VITE_URL_PATH
                    }/assets/icons/pw-closed-icon.svg`
                  : `${
                      import.meta.env.VITE_URL_PATH
                    }/assets/icons/pw-open-icon.svg`
              }
              alt={showPassword3 ? 'Hide password' : 'Show password'}
            />
          </span>
        </div>
      </div>

      <div className='flex_row_center w-100 g-8px'>
        <LoginBtnPublish className='grey1 back' btnText='돌아가기' />
        <LoginBtnPublish className='color1' btnText='비밀번호 등록' />
      </div>
    </>
  );
};

export default LoginPublish3;
