import { useState } from 'react';
import PublicTitlePublish from '../../common/components/title/PublicTitlePublish';

const LoginPublish1 = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showError, setShowError] = useState(false);

  const handleLoginClick = () => {
    // 에러 상태 토글 (UI 확인용)
    setShowError(true);
  };

  return (
    <>
      <PublicTitlePublish publicTitle='로그인' />
      <div className={`input_wrap mb-24px ${showError ? 'error' : ''}`}>
        <p className='input_label'>아이디</p>
        <input
          type='text'
          className='my_input login'
          placeholder='아이디(고객 코드)를 입력해 주세요.'
        />
        {showError && (
          <p className='error_msg'>아이디(고객 코드)를 확인해 주세요.</p>
        )}
      </div>
      <div className={`input_wrap mb-24px ${showError ? 'error' : ''}`}>
        <p className='input_label'>비밀번호</p>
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
        {showError && <p className='error_msg'>비밀번호를 확인해 주세요.</p>}
      </div>

      <div className='flex_end mb-24px web'>
        <button className='pw_find'>비밀번호를 잊으셨나요?</button>
      </div>

      <button className='login_btn color1' onClick={handleLoginClick}>
        로그인
      </button>
    </>
  );
};

export default LoginPublish1;
