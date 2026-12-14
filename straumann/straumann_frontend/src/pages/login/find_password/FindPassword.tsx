import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import LoginBtn from '../../../common/components/button/LoginBtn';
import useGoToNavigation from '../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../common/hooks/useModal';
import PublicTitle from '../../../common/layout/public/PublicTitle';
import { isValidPassword } from '../../../common/utils/checkValidation';
import { usePostManagePasswordRefresh } from '../../../hooks/비밀번호관리/usePostManagePasswordRefresh';
import { useGetAuthCodeNoAuth } from '../../../hooks/인증인가/useGetAuthCodeNoAuth';
import { usePostAuthEmailNoAuth } from '../../../hooks/인증인가/usePostAuthEmailNoAuth';
import { PostManagePasswordRefreshApiForm } from '../../../interfaces/비밀번호관리';

const FindPassword = () => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  const [time, setTime] = useState<number>(0);
  const [auth, setAuth] = useState<boolean>(false);
  // 비밀번호, 비밀번호 확인 보여주기 상태관리
  const [showPassword, setShowPassword] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);

  const [email, setEmail] = useState<string>('');
  const [passwordConfirm, setPasswordConfirm] = useState<string>('');

  const { register, watch, handleSubmit } =
    useForm<PostManagePasswordRefreshApiForm>();

  // 인증 요청
  const { mutate: postAuthEmailNoAuth } = usePostAuthEmailNoAuth();

  // 인증 확인
  const { mutate: getAuthCodeNoAuth } = useGetAuthCodeNoAuth();

  const { mutate: postManagePasswordRefresh } = usePostManagePasswordRefresh();

  const code = watch('code');
  const password = watch('password');
  const authCode = watch('authCode');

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
    if (code?.trim() === '') {
      handleModal({
        isOpen: true,
        contents: '아이디를 입력해 주세요.',
        type: 'alert',
        depth: 1,
      });
      return;
    }
    if (email.trim() === '') {
      handleModal({
        isOpen: true,
        contents: '이메일을 입력해 주세요.',
        type: 'alert',
        depth: 1,
      });
      return;
    }
    postAuthEmailNoAuth(
      { code: code, uemail: email },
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
    if (authCode?.trim() === '') {
      handleModal({
        isOpen: true,
        contents: '인증번호를 입력해 주세요.',
        type: 'alert',
        depth: 1,
      });
      return;
    }
    getAuthCodeNoAuth(
      { code: String(code), authCode: String(authCode) },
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

  // 비밀번호 변경
  const onSubmit = (data: PostManagePasswordRefreshApiForm) => {
    if (data?.password !== passwordConfirm) {
      handleModal({
        isOpen: true,
        contents: '비밀번호와 비밀번호 확인이 일치하지 않습니다.',
        type: 'alert',
        depth: 1,
      });
      return;
    }

    if (!isValidPassword(data?.password)) {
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
      contents: '비밀번호를 변경하시겠습니까?',
      type: 'select',
      depth: 1,
      callback: () => {
        postManagePasswordRefresh(data, {
          onSuccess: (res) => {
            if (String(res?.data?.code) === '0000' && res?.status === 200) {
              handleModal({
                isOpen: true,
                contents: '비밀번호가 성공적으로 변경되었습니다.',
                type: 'alert',
                depth: 2,
                closeAction: () => handleBack(),
              });
            }
          },
        });
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <PublicTitle publicTitle='비밀번호 찾기' />
      <div className='input_wrap mb-24px'>
        <p className='input_label'>아이디</p>
        <input
          type='text'
          className='my_input login'
          placeholder='아이디(고객 코드)를 입력해 주세요.'
          {...register('code')}
        />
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
            {time > 0 ? formatTime(time) : '인증 필요'}
          </span>
        </div>
        <div className='input-group'>
          <input
            type='text'
            className='my_input input-btn'
            placeholder='인증번호를 입력해 주세요.'
            {...register('authCode')}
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
            {...register('password')}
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
            value={passwordConfirm}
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
          btnText='비밀번호 변경'
          onClick={handleSubmit(onSubmit)}
          disabled={!auth || !password || !passwordConfirm}
        />
      </div>
    </form>
  );
};

export default FindPassword;
