import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useLocation } from 'react-router-dom';
import LoginBtn from '../../../../common/components/button/LoginBtn';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import PublicTitle from '../../../../common/layout/public/PublicTitle';
import { isValidPassword } from '../../../../common/utils/checkValidation';
import { usePostManagePasswordSalesUser } from '../../../../hooks/비밀번호관리/usePostManagePasswordSalesUser';
import { PostManagePasswordSalesUserApiForm } from '../../../../interfaces/비밀번호관리';

const SalesManager = () => {
  const location = useLocation();

  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const [confirmPassword, setConfirmPassword] = useState<string>('');

  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showPassword2, setShowPassword2] = useState<boolean>(false);
  const [showPassword3, setShowPassword3] = useState<boolean>(false);

  const { register, watch, handleSubmit } =
    useForm<PostManagePasswordSalesUserApiForm>();

  const oldPassword = watch('oldPassword');
  const newPassword = watch('newPassword');

  const { mutate: postManagePasswordSalesUser } =
    usePostManagePasswordSalesUser();

  // 돌아가기 - 로그인 페이지
  const handleBack = () => goToNavigation('login', {}, false);

  const onSubmit = (data: PostManagePasswordSalesUserApiForm) => {
    if (data.newPassword !== confirmPassword) {
      handleModal({
        isOpen: true,
        contents: '비밀번호와 비밀번호 확인이 일치하지 않습니다.',
        type: 'alert',
        depth: 1,
      });
      return;
    }
    if (!isValidPassword(data.newPassword)) {
      handleModal({
        isOpen: true,
        contents:
          '비밀번호는 10자 이상이어야 하며, 특수문자를 최소 1개 포함해야 합니다.',
        type: 'alert',
        depth: 1,
      });
      return;
    }

    handleModal({
      isOpen: true,
      contents: '비밀번호를 등록하시겠습니까?',
      depth: 1,
      type: 'select',
      callback: () => {
        postManagePasswordSalesUser(data, {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              handleModal({
                isOpen: true,
                contents: '비밀번호가 등록되었습니다.',
                type: 'alert',
                depth: 2,
                closeAction: () => {
                  goToNavigation('login', {}, true);
                },
              });
            }
          },
        });
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <PublicTitle publicTitle='비밀번호 등록' />
      <div className='input_wrap mb-24px'>
        <p className='input_label'>아이디</p>
        <span>{location.state?.result?.uid}</span>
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
            {...register('oldPassword')}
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
            {...register('newPassword')}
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
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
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
        <LoginBtn
          className='grey1 back'
          btnText='돌아가기'
          onClick={handleBack}
        />
        <LoginBtn
          className='color1'
          btnText='비밀번호 등록'
          type='submit'
          onClick={handleSubmit(onSubmit)}
          disabled={!confirmPassword || !oldPassword || !newPassword}
        />
      </div>
    </form>
  );
};

export default SalesManager;
