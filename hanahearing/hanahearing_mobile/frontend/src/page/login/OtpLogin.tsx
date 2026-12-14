import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import LoginBtnPublish from '@/publishing/common/components/button/LoginBtnPublish';
import VerificationCodeInput from '@/publishing/common/components/codeinput/VerificationCodeInput';
import LocalNavPublish from '@/publishing/common/components/navigation/LocalNavPublish';
import { toAppPath } from '@/common/utils/routePath';
import { usePostAuthLogin } from './hooks/usePostAuthLogin';

const OTP_LENGTH = 6;

/** OTP 인증번호 입력 — 최초 로그인·홈 계정 추가 */
function OtpLogin() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const returnTo = searchParams.get('return');
  const isFromHome = !!returnTo?.startsWith('home');
  const backPath = returnTo ? toAppPath(returnTo) : toAppPath('login');
  const backLabel = isFromHome ? '홈으로' : '로그인으로';
  const menu1 = isFromHome ? '홈' : '로그인';
  const menu1To = isFromHome ? toAppPath('home') : toAppPath('login');
  const successPath = returnTo ? toAppPath(returnTo) : toAppPath('login');

  const [otp, setOtp] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isRegistered, setIsRegistered] = useState(false);

  const { mutate: login, isPending } = usePostAuthLogin(
    () => {
      setErrorMessage('');
      setIsRegistered(true);
      queryClient.invalidateQueries({ queryKey: ['accountSummaries'] });
      navigate(successPath, { replace: true });
    },
    (message) => {
      setErrorMessage(message);
    },
  );

  const handleSubmit = () => {
    if (otp.length !== OTP_LENGTH || isPending || isRegistered) return;
    setErrorMessage('');
    login(otp);
  };

  return (
    <>
      <section className="top_sec ptb-22px">
        <Link to={backPath} className="prev_nav">
          {backLabel}
        </Link>
      </section>

      <LocalNavPublish
        menu1={menu1}
        menu2="OTP 인증번호 입력"
        to1={menu1To}
        className="mb-26px"
      />

      <section className="shadow_wrap flex_col_center mb-30px">
        <div className="otp_icon mb-16px" aria-hidden="true" />
        <b className="fw-700 f-24px lh-140 mb-15px">인증번호 입력</b>
        <p className="t-center t-grey lh-140 mb-24px">
          방문하신 하나히어링 매장에서
          <br />
          발급받은 <b>6자리 인증번호</b>를 입력해주세요.
          <br />
          인증번호는 발급 후 3분간 유효합니다.
        </p>

        <VerificationCodeInput
          onChange={setOtp}
          disabled={isPending || isRegistered}
        />

        {errorMessage ? (
          <p className="input-error d-block t-center mt-16px" role="alert">
            {errorMessage}
          </p>
        ) : null}

        <LoginBtnPublish
          btnText={isPending ? '인증 중...' : '인증하기'}
          className="color1 mt-24px"
          disabled={isPending || isRegistered || otp.length !== OTP_LENGTH}
          onClick={handleSubmit}
        />
      </section>

      <p className="lh-140 t-center">
        인증번호가 없으신가요?
        <br />
        가까운 하나히어링 매장에 문의해주세요.
      </p>
    </>
  );
}

export default OtpLogin;
