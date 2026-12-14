import { useState } from 'react';

const LoginPublish3 = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <h2 className='login_title mb-24px'>비밀번호 재설정</h2>

      <div className='findpw_step_wrap mb-36px'>
        <div className='step_item_wrap done'>
          <div className='step_num'>1</div>
          <span className='step_text'>본인 확인</span>
        </div>
        <div className='step_item_wrap active'>
          <div className='step_num'>2</div>
          <span className='step_text'>재설정</span>
        </div>
      </div>

      <div className='input_wrap mb-24px'>
        <label className='input_label' htmlFor='login-new-password'>
          새 비밀번호
        </label>
        <div className='input-group'>
          <input
            id='login-new-password'
            name='newPassword'
            className='my_input login pw'
            type={showPassword ? 'text' : 'password'}
            placeholder='새 비밀번호를 입력해주세요.'
            autoComplete='new-password'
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
      </div>

      <div className='input_wrap'>
        <label className='input_label' htmlFor='login-confirm-password'>
          비밀번호 확인
        </label>
        <div className='input-group'>
          <input
            id='login-confirm-password'
            name='confirmPassword'
            className='my_input login pw'
            type={showPassword ? 'text' : 'password'}
            placeholder='비밀번호를 확인해주세요.'
            autoComplete='new-password'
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
      </div>

      <button type='button' name='login' className='login_btn color1 mt-36px'>
        비밀번호 변경
      </button>

      <button type='button' name='findPassword' className='pw_find mt-24px'>
        ← 로그인으로 돌아가기
      </button>
    </>
  );
};

export default LoginPublish3;
