import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import LoginBtn from '../../../../common/components/button/LoginBtn';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../common/hooks/useModal';
import PublicTitle from '../../../../common/layout/public/PublicTitle';
import { isValidPassword } from '../../../../common/utils/checkValidation';
import { usePatchManagePassword } from '../../../../hooks/비밀번호관리/usePatchManagePassword';
import { useGetAuthCode } from '../../../../hooks/인증인가/useGetAuthCode';
import { usePostAuthEmail } from '../../../../hooks/인증인가/usePostAuthEmail';

const Customer = () => {
  const location = useLocation();

  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const [time, setTime] = useState<number>(0); // 초 단위 (300 = 5분)
  const [auth, setAuth] = useState<boolean>(false); // 이메일 인증 여부

  const [email, setEmail] = useState<string>('');
  const [authCode, setAuthCode] = useState<string>('');

  const [password, setPassword] = useState<string>('');
  const [passwordConfirm, setPasswordConfirm] = useState<string>('');

  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showPassword2, setShowPassword2] = useState<boolean>(false);

  const { mutate: patchManagePassword } = usePatchManagePassword();

  const { mutate: postAuthEmail } = usePostAuthEmail();
  // 인증 확인
  const { mutate: getAuthCode } = useGetAuthCode();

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

  // 이메일 인증 요청
  const handleAuthRequest = () => {
    if (email.trim() === '') {
      handleModal({
        isOpen: true,
        contents: '이메일을 입력해 주세요.',
        type: 'alert',
        depth: 1,
      });
      return;
    }
    postAuthEmail(
      { email: email },
      {
        onSuccess: (res) => {
          if (String(res?.data?.code) === '0000' && res?.status === 200) {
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
        depth: 1,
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

  // 돌아가기 - 로그인 페이지
  const handleBack = () => goToNavigation('login', {}, false);

  const onSubmit = () => {
    if (password !== passwordConfirm) {
      handleModal({
        isOpen: true,
        contents: '비밀번호와 비밀번호 확인이 일치하지 않습니다.',
        type: 'alert',
        depth: 1,
      });
      return;
    }
    if (!isValidPassword(password)) {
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
      type: 'select',
      depth: 1,
      callback: () => {
        patchManagePassword(
          {
            oldPassword: location?.state?.result?.password,
            newPassword: password,
            authCode: authCode,
          },
          {
            onSuccess: (res) => {
              if (String(res?.data?.code) === '0000' && res?.status === 200) {
                handleModal({
                  isOpen: true,
                  contents:
                    '비밀번호가 등록되었습니다. 로그인 페이지로 이동합니다.',
                  type: 'alert',
                  depth: 2,
                  closeAction: () => {
                    goToNavigation('login', {}, true);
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
    <form onSubmit={onSubmit}>
      <PublicTitle publicTitle='비밀번호 등록' />
      <div className='input_wrap mb-24px'>
        <p className='input_label'>아이디</p>
        <span>{location.state?.result?.uid}</span>
      </div>
      <div className='input_wrap mb-24px'>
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
      </div>

      <div className='input_wrap mb-24px'>
        <p className='input_label'>
          비밀번호<span className='required'>*</span>
        </p>
        <div className='input-group'>
          <input
            className='my_input login pw'
            type={showPassword ? 'text' : 'password'}
            placeholder='비밀번호를 입력해 주세요.'
            value={password || ''}
            onChange={(e) => setPassword(e.target.value)}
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
          비밀번호 확인<span className='required'>*</span>
        </p>
        <div className='input-group'>
          <input
            className='my_input login pw'
            type={showPassword2 ? 'text' : 'password'}
            placeholder='비밀번호를 확인해 주세요.'
            value={passwordConfirm || ''}
            onChange={(e) => setPasswordConfirm(e.target.value)}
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

      <div className='flex_row_center w-100 g-8px'>
        <LoginBtn
          className='grey1 back'
          btnText='돌아가기'
          onClick={handleBack}
        />
        <LoginBtn
          className='color1'
          btnText='비밀번호 등록'
          onClick={onSubmit}
          disabled={!auth || !password || !passwordConfirm}
        />
      </div>
    </form>
  );
};

export default Customer;
