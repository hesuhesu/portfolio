import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import TotalBtn from '../components/button/TotalBtn';
import { useModal } from '../hooks/useModal';

import { useAtomValue } from 'jotai';
import { usePatchManagePassword } from '../../hooks/비밀번호관리/usePatchManagePassword';
import { useGetAuthCode } from '../../hooks/인증인가/useGetAuthCode';
import { usePostAuthEmail } from '../../hooks/인증인가/usePostAuthEmail';
import { PatchManagePasswordApiForm } from '../../interfaces/비밀번호관리';
import { jwtInfo } from '../state';
import { isValidPassword } from '../utils/checkValidation';

const PasswordChangeModal = ({ depth }: { depth: number }) => {
  const jwt = useAtomValue(jwtInfo);

  const { handleModal, resetModal } = useModal();
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showPassword2, setShowPassword2] = useState<boolean>(false);
  const [showPassword3, setShowPassword3] = useState<boolean>(false);

  const [time, setTime] = useState<number>(0); // 초 단위 (300 = 5분)
  const [auth, setAuth] = useState<boolean>(false); // 이메일 인증 여부

  const [email, setEmail] = useState<string>('');
  const [authCode, setAuthCode] = useState<string>('');

  const [newPasswordConfirm, setNewPasswordConfirm] = useState<string>('');

  const { mutate: postAuthEmail } = usePostAuthEmail();
  // 인증 확인
  const { mutate: getAuthCode } = useGetAuthCode();

  const { mutate: patchManagePassword } = usePatchManagePassword();

  const { handleSubmit, register, watch } =
    useForm<PatchManagePasswordApiForm>();

  useEffect(() => {
    if (time <= 0) return;

    const timer = setInterval(() => {
      setTime((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [time]);

  // 시간 포맷 변환 (mm:ss)
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;

    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleClose = () => resetModal(depth);

  // 이메일 인증 요청
  const handleAuthRequest = () => {
    if (email.trim() === '') {
      handleModal({
        isOpen: true,
        contents: '이메일을 입력해 주세요.',
        type: 'alert',
        depth: depth + 1,
      });
      return;
    }
    postAuthEmail(
      { email: email },
      {
        onSuccess: (res) => {
          if (
            String(res?.data?.code) === '0000' &&
            res?.status === 200 &&
            res?.data?.result === true
          ) {
            setAuth(false);
            setTime(300); // 5분 = 300초
          }
        },
      },
    );
  };

  // 이메일 인증 확인
  const handleAuthConfirm = () => {
    if (authCode.trim() === '') {
      handleModal({
        isOpen: true,
        contents: '인증번호를 입력해 주세요.',
        type: 'alert',
        depth: depth + 1,
      });
      return;
    }
    getAuthCode(
      { authCode: authCode },
      {
        onSuccess: (res) => {
          if (
            String(res?.data?.code) === '0000' &&
            res?.status === 200 &&
            res?.data?.result === true
          ) {
            setAuth(true);
            setTime(0);
          }
        },
      },
    );
  };

  const onSubmit = (data: PatchManagePasswordApiForm) => {
    if (data.newPassword !== newPasswordConfirm) {
      handleModal({
        isOpen: true,
        contents: '신규 비밀번호와 비밀번호 확인이 일치하지 않습니다.',
        depth: depth + 1,
        type: 'alert',
      });
      return;
    }

    if (!isValidPassword(data.newPassword)) {
      handleModal({
        isOpen: true,
        contents:
          '비밀번호는 10자 이상이어야 하며, 특수문자를 최소 1개 포함해야 합니다.',
        type: 'alert',
        depth: depth + 1,
      });
      return;
    }

    handleModal({
      isOpen: true,
      contents: '비밀번호를 변경하시겠습니까?',
      depth: depth + 1,
      type: 'select',
      callback: () => {
        patchManagePassword(
          { ...data },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                handleModal({
                  isOpen: true,
                  contents: '비밀번호가 변경되었습니다.',
                  type: 'alert',
                  depth: depth + 2,
                  callback: () => {
                    resetModal(depth);
                  },
                });
              }
            },
          },
        );
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <section className='modal_body'>
        {/* <div className='input_wrap mb-24px'>
          <p className='input_label'>이메일</p>
          <div className='input-group'>
            <input
              type='email'
              className='my_input input-btn'
              placeholder='이메일을 입력해 주세요.'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button
              className='code_btn'
              type='button'
              onClick={handleAuthRequest}
            >
              인증요청
            </button>
          </div>
        </div>
        <div className='input_wrap mb-24px'>
          <div className='flex_row_between_center'>
            <p className='input_label'>인증번호</p>
            <span className='code_time'>
              {time > 0
                ? formatTime(time)
                : auth === true
                  ? '인증 완료'
                  : '인증 필요'}
            </span>
          </div>
          <div className='input-group'>
            <input
              type='text'
              className='my_input input-btn'
              placeholder='인증번호를 입력해 주세요.'
              value={authCode}
              onChange={(e) => setAuthCode(e.target.value)}
              disabled={auth}
            />
            <button
              className='code_btn'
              type='button'
              onClick={handleAuthConfirm}
              disabled={auth}
            >
              인증확인
            </button>
          </div>
        </div> */}

        <div className='input_wrap mb-20px'>
          <p className='input_label f-15px'>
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
        <div className='input_wrap mb-20px'>
          <p className='input_label f-15px'>
            신규 비밀번호<span className='required'>*</span>
          </p>
          <div className='input-group'>
            <input
              className='my_input login pw'
              type={showPassword2 ? 'text' : 'password'}
              placeholder='신규 비밀번호를 입력해 주세요.'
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
        <div className='input_wrap mb-4px'>
          <p className='input_label f-15px'>
            비밀번호 확인<span className='required'>*</span>
          </p>
          <div className='input-group'>
            <input
              className='my_input login pw'
              type={showPassword3 ? 'text' : 'password'}
              placeholder='신규 비밀번호를 다시 입력해 주세요.'
              value={newPasswordConfirm}
              onChange={(e) => setNewPasswordConfirm(e.target.value)}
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
      </section>
      <footer className='modal_footer'>
        <div className='flex_end'>
          <div className='flex_row_center g-8px'>
            <TotalBtn btnText='취소' className='grey1' onClick={handleClose} />
            <TotalBtn
              btnText='저장'
              className='color1'
              onClick={handleSubmit(onSubmit)}
              type='submit'
              disabled={
                !newPasswordConfirm ||
                watch('newPassword') === '' ||
                watch('oldPassword') === ''
              }
            />
          </div>
        </div>
      </footer>
    </form>
  );
};

export default PasswordChangeModal;
