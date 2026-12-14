import { useEffect, useState } from 'react';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { useForm } from 'react-hook-form';
import {
  MEMBER_LOGIN_ID_MAX_CHARS,
  MEMBER_PASSWORD_MAX_CHARS,
  clampByMaxChars,
} from '../../../common/utils/checkValidation';
import { PostAuthLoginApiForm } from '../../../interfaces/인증인가';
import { usePostAuthLogin } from '../../../hooks/인증인가/usePostAuthLogin';

const Main = () => {
  const { goToNavigation } = useGoToNavigation();

  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [rememberId, setRememberId] = useState<boolean>(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<PostAuthLoginApiForm>();

  const { mutate: postAuthLogin } = usePostAuthLogin();

  useEffect(() => {
    if (localStorage.getItem('rememberId')) {
      setRememberId(true);
      setValue('loginId', String(localStorage.getItem('rememberId')));
    }
  }, [setValue]);

  const handleFindPassword = () => {
    goToNavigation('login/find-password', {}, false);
  };

  const onSubmit = (data: PostAuthLoginApiForm) => {
    if (rememberId) {
      localStorage.setItem('rememberId', String(data.loginId));
    } else {
      localStorage.removeItem('rememberId');
    }
    postAuthLogin(data);
  };

  const loginIdRegister = register('loginId', { required: true });
  const passwordRegister = register('password', { required: true });

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <div className={`input_wrap mb-24px ${errors.loginId ? 'error' : ''}`}>
        <label className='input_label' htmlFor='login-id'>
          아이디
        </label>
        <input
          id='login-id'
          type='text'
          className='my_input login'
          placeholder='아이디를 입력해주세요.'
          autoComplete='id'
          maxLength={MEMBER_LOGIN_ID_MAX_CHARS}
          name={loginIdRegister.name}
          ref={loginIdRegister.ref}
          onBlur={loginIdRegister.onBlur}
          onChange={(e) => {
            e.target.value = clampByMaxChars(
              e.target.value,
              MEMBER_LOGIN_ID_MAX_CHARS,
            );
            loginIdRegister.onChange(e);
          }}
        />
        {errors.loginId && (
          <p id='login-id-error' className='error_msg' role='alert'>
            아이디를 입력해주세요.
          </p>
        )}
      </div>

      <div className={`input_wrap mb-24px ${errors.password ? 'error' : ''}`}>
        <label className='input_label' htmlFor='login-password'>
          비밀번호
        </label>
        <div className='input-group'>
          <input
            id='login-password'
            className='my_input login pw'
            type={showPassword ? 'text' : 'password'}
            placeholder='비밀번호를 입력해주세요.'
            autoComplete='current-password'
            maxLength={MEMBER_PASSWORD_MAX_CHARS}
            name={passwordRegister.name}
            ref={passwordRegister.ref}
            onBlur={passwordRegister.onBlur}
            onChange={(e) => {
              e.target.value = clampByMaxChars(
                e.target.value,
                MEMBER_PASSWORD_MAX_CHARS,
              );
              passwordRegister.onChange(e);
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
        {errors.password && (
          <p id='login-password-error' className='error_msg' role='alert'>
            비밀번호를 입력해주세요.
          </p>
        )}
      </div>

      <div className='flex_row_between_center mb-36px'>
        <label className='checkbox_wrap'>
          <input
            type='checkbox'
            name='rememberId'
            className='my_checkbox'
            checked={rememberId}
            onChange={() => setRememberId(!rememberId)}
          />
          <span>아이디 저장</span>
        </label>
        <button
          type='button'
          name='findPassword'
          className='pw_find'
          onClick={handleFindPassword}
        >
          비밀번호를 잊으셨나요?
        </button>
      </div>

      <button type='submit' name='login' className='login_btn color1'>
        로그인
      </button>
    </form>
  );
};

export default Main;
