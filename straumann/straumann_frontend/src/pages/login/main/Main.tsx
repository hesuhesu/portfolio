import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../common/hooks/useModal';
import { useResetData } from '../../../common/hooks/useResetData';
import PublicTitle from '../../../common/layout/public/PublicTitle';
import { usePostAuthLogin } from '../../../hooks/인증인가/usePostAuthLogin';
import { PostAuthLoginApiForm } from '../../../interfaces/인증인가';

const Main = () => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const { resetData } = useResetData();

  // 비밀번호 보이기 여부 상태관리
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PostAuthLoginApiForm>();

  const { mutate: postAuthLogin } = usePostAuthLogin();

  useEffect(() => {
    resetData();
  }, []);

  // 비밀번호 찾기
  const handleFindPw = () => goToNavigation('login/find/password', {}, false);

  //
  const onSubmit = (data: PostAuthLoginApiForm) => {
    if (data.id.trim() === '' || data.password.trim() === '') {
      handleModal({
        isOpen: true,
        contents: '아이디 또는 비밀번호를 입력해 주세요.',
        type: 'alert',
        depth: 1,
      });
      return;
    }

    postAuthLogin(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <PublicTitle publicTitle='로그인' />
      <div className={`input_wrap mb-24px ${errors.id ? 'error' : ''}`}>
        <p className='input_label'>아이디</p>
        <input
          type='text'
          className='my_input login'
          placeholder='아이디(고객 코드)를 입력해 주세요.'
          {...register('id', {
            required: '아이디를 입력해 주세요.',
            validate: (v) => v.trim() !== '' || '아이디를 입력해 주세요.',
          })}
        />
        {errors.id && (
          <p className='error_msg'>아이디(고객 코드)를 확인해 주세요.</p>
        )}
      </div>
      <div className={`input_wrap mb-24px ${errors.password ? 'error' : ''}`}>
        <p className='input_label'>비밀번호</p>
        <div className='input-group'>
          <input
            className='my_input login pw'
            type={showPassword ? 'text' : 'password'}
            placeholder='비밀번호를 입력해 주세요.'
            {...register('password', {
              required: '비밀번호를 입력해 주세요.',
              validate: (v) => v.trim() !== '' || '비밀번호를 입력해 주세요.',
            })}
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
        {errors.password && (
          <p className='error_msg'>비밀번호를 확인해 주세요.</p>
        )}
      </div>

      <div className='flex_end mb-24px web'>
        <button className='pw_find' type='button' onClick={handleFindPw}>
          비밀번호를 잊으셨나요?
        </button>
      </div>

      <button className='login_btn color1' onClick={handleSubmit(onSubmit)}>
        로그인
      </button>
    </form>
  );
};

export default Main;
