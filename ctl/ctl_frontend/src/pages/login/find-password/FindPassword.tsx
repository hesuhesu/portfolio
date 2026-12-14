import { useFindPassword } from './hooks/useFindPassword';

// 비밀번호 재설정 — Step1 본인 확인 / Step2 새 비밀번호
const FindPassword = () => {
  const {
    step,
    codeSent,
    showCodeError,
    showPassword,
    showPassword2,
    remainingSeconds,
    formStep1,
    formStep2,
    step1Errors,
    step2Errors,
    maskedEmail,
    isSubmitting,
    newPassword,
    setShowPassword,
    setShowPassword2,
    handleGoToLogin,
    handleResendCode,
    handleChangePassword,
    handleStep1Submit,
    clearCodeError,
    formatRemainingTime,
    memberLoginIdRules,
    memberEmailRules,
    memberNewPasswordRules,
    buildConfirmPasswordRules,
    clampLoginId,
    clampPassword,
  } = useFindPassword();

  const idField = formStep1.register('id', memberLoginIdRules);
  const emailField = formStep1.register('email', memberEmailRules);
  const codeField = formStep1.register('code', { onChange: clearCodeError });
  const newPasswordField = formStep2.register(
    'newPassword',
    memberNewPasswordRules,
  );
  const confirmPasswordField = formStep2.register('confirmPassword', {
    ...buildConfirmPasswordRules(newPassword ?? ''),
  });

  return (
    <>
      <h2 className='login_title mb-24px'>
        {/* {step === 1 ? '비밀번호 재설정' : '비밀번호 변경'} */}
        비밀번호 재설정
      </h2>

      <div className='findpw_step_wrap mb-36px'>
        <div className={`step_item_wrap ${step === 1 ? 'active' : ''}`}>
          <div className='step_num'>1</div>
          <span className='step_text'>본인 확인</span>
        </div>
        <div className={`step_item_wrap ${step === 2 ? 'active' : ''}`}>
          <div className='step_num'>2</div>
          <span className='step_text'>재설정</span>
        </div>
      </div>
      {step === 1 && (
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            if (!isSubmitting) handleStep1Submit();
          }}
        >
          <div
            className={`input_wrap mb-24px ${step1Errors.id ? 'error' : ''}`}
          >
            <label className='input_label' htmlFor='findpw-id'>
              사용자 ID
            </label>
            <input
              id='findpw-id'
              type='text'
              className='my_input login'
              placeholder='사용자 ID를 입력해주세요.'
              autoComplete='id'
              disabled={isSubmitting}
              maxLength={20}
              name={idField.name}
              ref={idField.ref}
              onBlur={idField.onBlur}
              onChange={(e) => {
                e.target.value = clampLoginId(e.target.value);
                idField.onChange(e);
              }}
            />
            {step1Errors.id && (
              <p className='error_msg' role='alert'>
                {step1Errors.id.message}
              </p>
            )}
          </div>
          <div className={`input_wrap ${step1Errors.email ? 'error' : ''}`}>
            <label className='input_label' htmlFor='findpw-email'>
              이메일
            </label>
            <input
              id='findpw-email'
              type='text'
              className='my_input login'
              placeholder='이메일을 입력해주세요.'
              autoComplete='email'
              disabled={isSubmitting}
              {...emailField}
            />
            {step1Errors.email && (
              <p className='error_msg' role='alert'>
                {step1Errors.email.message}
              </p>
            )}
          </div>

          {codeSent && (
            <div className='code_input_wrap w-100 mt-20px'>
              <div className='blue_wrap mb-20px'>
                <span className='underline'>{maskedEmail}</span>로 인증번호를
                발송했습니다.
              </div>
              <div
                className={`input_wrap ${step1Errors.code || showCodeError ? 'error' : ''}`}
              >
                <div className='flex_row_between_center'>
                  <label className='input_label' htmlFor='findpw-code'>
                    인증번호
                  </label>
                  <span className='code_time'>
                    {formatRemainingTime(remainingSeconds)}
                  </span>
                </div>
                <div className='input-group'>
                  <input
                    id='findpw-code'
                    type='text'
                    className='my_input login verify'
                    placeholder='인증번호를 입력해주세요.'
                    autoComplete='off'
                    disabled={isSubmitting}
                    {...codeField}
                  />
                  <button
                    type='button'
                    className='basic_btn color1 verify_btn'
                    onClick={handleResendCode}
                    disabled={isSubmitting}
                  >
                    재발송
                  </button>
                </div>
                {step1Errors.code && (
                  <p className='error_msg' role='alert'>
                    {step1Errors.code.message}
                  </p>
                )}
                {showCodeError && !step1Errors.code && (
                  <p className='error_msg' role='alert'>
                    인증번호가 일치하지 않습니다.
                  </p>
                )}
              </div>
            </div>
          )}

          <button
            type='submit'
            name='login'
            className='login_btn color1 mt-36px'
            disabled={isSubmitting}
          >
            {codeSent ? '인증 확인' : '인증번호 발송'}
          </button>
        </form>
      )}
      {step === 2 && (
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            if (!isSubmitting) handleChangePassword();
          }}
        >
          <div
            className={`input_wrap mb-24px ${step2Errors.newPassword ? 'error' : ''}`}
          >
            <label className='input_label' htmlFor='login-new-password'>
              새 비밀번호
            </label>
            <div className='input-group'>
              <input
                id='login-new-password'
                className='my_input login pw'
                type={showPassword ? 'text' : 'password'}
                placeholder='새 비밀번호를 입력해주세요.'
                autoComplete='new-password'
                disabled={isSubmitting}
                maxLength={16}
                name={newPasswordField.name}
                ref={newPasswordField.ref}
                onBlur={newPasswordField.onBlur}
                onChange={(e) => {
                  e.target.value = clampPassword(e.target.value);
                  newPasswordField.onChange(e);
                }}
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
            {step2Errors.newPassword && (
              <p className='error_msg' role='alert'>
                {step2Errors.newPassword.message}
              </p>
            )}
          </div>

          <div
            className={`input_wrap ${step2Errors.confirmPassword ? 'error' : ''}`}
          >
            <label className='input_label' htmlFor='login-confirm-password'>
              비밀번호 확인
            </label>
            <div className='input-group'>
              <input
                id='login-confirm-password'
                className='my_input login pw'
                type={showPassword2 ? 'text' : 'password'}
                placeholder='비밀번호를 확인해주세요.'
                autoComplete='new-password'
                disabled={isSubmitting}
                maxLength={16}
                name={confirmPasswordField.name}
                ref={confirmPasswordField.ref}
                onBlur={confirmPasswordField.onBlur}
                onChange={(e) => {
                  e.target.value = clampPassword(e.target.value);
                  confirmPasswordField.onChange(e);
                }}
              />
              <span
                className='pw_icon'
                role='button'
                tabIndex={0}
                aria-label={showPassword2 ? '비밀번호 숨기기' : '비밀번호 표시'}
                aria-pressed={showPassword2}
                onClick={() => setShowPassword2(!showPassword2)}
              >
                <img
                  src={
                    showPassword2
                      ? `${
                          import.meta.env.VITE_BASE_URL
                        }/assets/icons/pw-closed-icon.svg`
                      : `${
                          import.meta.env.VITE_BASE_URL
                        }/assets/icons/pw-open-icon.svg`
                  }
                  alt={showPassword2 ? 'Hide password' : 'Show password'}
                />
              </span>
            </div>
            {step2Errors.confirmPassword && (
              <p className='error_msg' role='alert'>
                {step2Errors.confirmPassword.message}
              </p>
            )}
          </div>

          <button
            type='submit'
            name='login'
            className='login_btn color1 mt-36px'
            disabled={isSubmitting}
          >
            비밀번호 변경
          </button>
        </form>
      )}
      <button
        type='button'
        name='findPassword'
        className='pw_find mt-24px'
        onClick={handleGoToLogin}
      >
        ← 로그인으로 돌아가기
      </button>
    </>
  );
};

export default FindPassword;
