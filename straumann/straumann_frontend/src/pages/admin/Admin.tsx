import { useState } from 'react';
import { useForm } from 'react-hook-form';
import LoginBtn from '../../common/components/button/LoginBtn';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import { useModal } from '../../common/hooks/useModal';
import PublicTitle from '../../common/layout/public/PublicTitle';
import { usePostAdminPassword } from '../../hooks/Admin/usePostAdminPassword';
import { usePostAdminVerify } from '../../hooks/Admin/usePostAdminVerify';
import {
  PostAdminPasswordApiForm,
  PostAdminVerifyApiForm,
} from '../../interfaces/Admin';

const ADMIN_ID = 'admin';

const Admin = () => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const [verified, setVerified] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordConfirm, setPasswordConfirm] = useState('');

  const {
    register: registerVerify,
    handleSubmit: handleVerifySubmit,
    formState: { errors: verifyErrors },
  } = useForm<PostAdminVerifyApiForm>({
    defaultValues: { id: ADMIN_ID, password: '' },
  });

  const {
    register: registerPassword,
    handleSubmit: handlePasswordSubmit,
    watch,
  } = useForm<PostAdminPasswordApiForm>({
    defaultValues: { currentPassword: '', newPassword: '' },
  });

  const { mutate: postAdminVerify } = usePostAdminVerify();
  const { mutate: postAdminPassword } = usePostAdminPassword();

  const newPassword = watch('newPassword');

  const onVerify = (data: PostAdminVerifyApiForm) => {
    if (data.id.trim() !== ADMIN_ID) {
      handleModal({
        isOpen: true,
        contents: '관리자 아이디만 사용할 수 있습니다.',
        type: 'alert',
        depth: 1,
      });
      return;
    }
    if (data.password.trim() === '') {
      handleModal({
        isOpen: true,
        contents: '비밀번호를 입력해 주세요.',
        type: 'alert',
        depth: 1,
      });
      return;
    }

    postAdminVerify(
      { id: ADMIN_ID, password: data.password },
      {
        onSuccess: (res) => {
          if (
            String(res?.data?.code) === '0000' &&
            res?.status === 200 &&
            res?.data?.result === true
          ) {
            setCurrentPassword(data.password);
            setVerified(true);
          }
        },
      },
    );
  };

  const onChangePassword = (data: PostAdminPasswordApiForm) => {
    if (data.newPassword.trim() === '') {
      handleModal({
        isOpen: true,
        contents: '새 비밀번호를 입력해 주세요.',
        type: 'alert',
        depth: 1,
      });
      return;
    }
    if (data.newPassword !== passwordConfirm) {
      handleModal({
        isOpen: true,
        contents: '비밀번호와 비밀번호 확인이 일치하지 않습니다.',
        type: 'alert',
        depth: 1,
      });
      return;
    }

    handleModal({
      isOpen: true,
      contents: '비밀번호를 변경하시겠습니까?',
      type: 'select',
      depth: 1,
      callback: () => {
        postAdminPassword({
          currentPassword,
          newPassword: data.newPassword,
        });
      },
    });
  };

  const handleBack = () => goToNavigation('login', {}, false);

  const pwIcon = (show: boolean) =>
    show
      ? `${import.meta.env.VITE_URL_PATH}/assets/icons/pw-closed-icon.svg`
      : `${import.meta.env.VITE_URL_PATH}/assets/icons/pw-open-icon.svg`;

  if (!verified) {
    return (
      <form onSubmit={handleVerifySubmit(onVerify)}>
        <PublicTitle publicTitle='관리자 계정' />
        <div className={`input_wrap mb-24px ${verifyErrors.id ? 'error' : ''}`}>
          <p className='input_label'>아이디</p>
          <input
            type='text'
            className='my_input login'
            placeholder='admin'
            {...registerVerify('id', {
              required: '아이디를 입력해 주세요.',
              validate: (v) =>
                v.trim() === ADMIN_ID || '관리자 아이디만 사용할 수 있습니다.',
            })}
          />
          {verifyErrors.id && (
            <p className='error_msg'>{verifyErrors.id.message}</p>
          )}
        </div>
        <div
          className={`input_wrap mb-24px ${verifyErrors.password ? 'error' : ''}`}
        >
          <p className='input_label'>비밀번호</p>
          <div className='input-group'>
            <input
              className='my_input login pw'
              type={showPassword ? 'text' : 'password'}
              placeholder='비밀번호를 입력해 주세요.'
              {...registerVerify('password', {
                required: '비밀번호를 입력해 주세요.',
              })}
            />
            <span
              className='pw_icon'
              role='button'
              onClick={() => setShowPassword(!showPassword)}
            >
              <img
                src={pwIcon(showPassword)}
                alt={showPassword ? 'Hide password' : 'Show password'}
              />
            </span>
          </div>
          {verifyErrors.password && (
            <p className='error_msg'>{verifyErrors.password.message}</p>
          )}
        </div>

        <div className='flex_row_center w-100 g-8px'>
          <LoginBtn
            className='grey1 back'
            btnText='돌아가기'
            onClick={handleBack}
          />
          <LoginBtn className='color1' btnText='확인' type='submit' />
        </div>
      </form>
    );
  }

  return (
    <form onSubmit={handlePasswordSubmit(onChangePassword)}>
      <PublicTitle publicTitle='비밀번호 변경' />
      <div className='input_wrap mb-24px'>
        <p className='input_label'>아이디</p>
        <input
          type='text'
          className='my_input login'
          value={ADMIN_ID}
          disabled
        />
      </div>
      <div className='input_wrap mb-24px'>
        <p className='input_label'>
          새 비밀번호<span className='required'>*</span>
        </p>
        <div className='input-group'>
          <input
            className='my_input login pw'
            type={showNewPassword ? 'text' : 'password'}
            placeholder='새 비밀번호를 입력해 주세요.'
            {...registerPassword('newPassword')}
          />
          <span
            className='pw_icon'
            role='button'
            onClick={() => setShowNewPassword(!showNewPassword)}
          >
            <img
              src={pwIcon(showNewPassword)}
              alt={showNewPassword ? 'Hide password' : 'Show password'}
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
            type={showConfirmPassword ? 'text' : 'password'}
            placeholder='비밀번호를 확인해 주세요.'
            value={passwordConfirm}
            onChange={(e) => setPasswordConfirm(e.target.value)}
          />
          <span
            className='pw_icon'
            role='button'
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            <img
              src={pwIcon(showConfirmPassword)}
              alt={showConfirmPassword ? 'Hide password' : 'Show password'}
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
          btnText='비밀번호 변경'
          type='submit'
          disabled={!newPassword || !passwordConfirm}
        />
      </div>
    </form>
  );
};

export default Admin;
