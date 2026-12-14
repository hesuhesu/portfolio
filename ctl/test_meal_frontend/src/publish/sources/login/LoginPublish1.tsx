import { useState } from 'react';

const LoginPublish1 = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showError, setShowError] = useState(false);

  const handleLoginClick = () => {
    // 에러 상태 토글 (UI 확인용)
    setShowError(true);
  };

  return (
    <>
      <div className={`input_wrap mb-24px ${showError ? 'error' : ''}`}>
        <label className='input_label' htmlFor='login-id'>
          아이디
        </label>
        <input
          id='login-id'
          name='id'
          type='text'
          className='my_input login'
          placeholder='아이디를 입력해주세요.'
          autoComplete='id'
        />
        {showError && (
          <p id='login-id-error' className='error_msg' role='alert'>
            아이디를 입력해주세요.
          </p>
        )}
      </div>

      <div className={`input_wrap mb-24px ${showError ? 'error' : ''}`}>
        <label className='input_label' htmlFor='login-password'>
          비밀번호
        </label>
        <div className='input-group'>
          <input
            id='login-password'
            name='password'
            className='my_input login pw'
            type={showPassword ? 'text' : 'password'}
            placeholder='비밀번호를 입력해주세요.'
            autoComplete='current-password'
          />
          <span
            className='pw_icon'
            role='button'
            tabIndex={0}
            aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 표시'}
            aria-pressed={showPassword}
            onClick={() => setShowPassword(!showPassword)}
          >
            <img
              src={
                showPassword
                  ? `${
                      import.meta.env.VITE_BASE_URL
                    }/assets/icons/pw-closed-icon.svg`
                  : `${
                      import.meta.env.VITE_BASE_URL
                    }/assets/icons/pw-open-icon.svg`
              }
              alt={showPassword ? 'Hide password' : 'Show password'}
            />
          </span>
        </div>
        {showError && (
          <p id='login-password-error' className='error_msg' role='alert'>
            비밀번호를 입력해주세요.
          </p>
        )}
      </div>

      <div className='flex_row_between_center mb-36px'>
        <label className='checkbox_wrap'>
          <input type='checkbox' name='rememberId' className='my_checkbox' />
          <span>아이디 저장</span>
        </label>
        <button type='button' name='findPassword' className='pw_find'>
          비밀번호를 잊으셨나요?
        </button>
      </div>

      <button
        type='button'
        name='login'
        className='login_btn color1'
        onClick={handleLoginClick}
      >
        로그인
      </button>
    </>
  );
};

export default LoginPublish1;
