import LoginBtnPublish from '@/publishing/common/components/button/LoginBtnPublish';
import VerificationCodeInput from '@/publishing/common/components/codeinput/VerificationCodeInput';
import LocalNavPublish from '@/publishing/common/components/navigation/LocalNavPublish';

const OtpLoginPublish1 = () => {
  return (
    <>
      <section className="top_sec ptb-22px">
        <a className="prev_nav">홈으로</a>
      </section>

      <LocalNavPublish
        menu1="홈"
        menu2="OTP 인증번호 입력"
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

        <VerificationCodeInput />

        <LoginBtnPublish btnText="인증하기" className="color1 mt-24px" />
      </section>

      <p className="lh-140 t-center">
        인증번호가 없으신가요?
        <br />
        가까운 하나히어링 매장에 문의해주세요.
      </p>
    </>
  );
};

export default OtpLoginPublish1;
