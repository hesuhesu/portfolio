import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toAppPath } from '@/common/utils/routePath';
import { useLoginOnboardingActions } from './hooks/useLoginOnboardingActions';

/** 로그인 전 랜딩 — 3단계 온보딩 완료 후 홈 진입 */
function Login() {
  const navigate = useNavigate();
  const {
    state,
    isComplete,
    goOtpLogin,
    completeListeningRecord,
    completeFittingGuide,
    stepClass,
    stepError,
  } = useLoginOnboardingActions();

  useEffect(() => {
    if (isComplete) {
      navigate(toAppPath('home'), { replace: true });
    }
  }, [isComplete, navigate]);

  return (
    <>
      <section className="top_sec pt-16px pb-16px">
        <a className="login_text">
          <b>첫 방문</b>을 위한<b className="pl-4px">간단한 준비</b>
        </a>
      </section>

      <img
        alt="하나히어링에 오신 것을 환영합니다! 대한민국 1등 보청기 전문센터의 명성에 맞게 최고의 피팅, 관리 서비스로 보답하겠습니다."
        src={`${import.meta.env.BASE_URL}assets/images/maincard1.svg`}
        className="maincard maincard-1"
      />

      <p className="lh-140 fw-600 f-18px mt-20px mb-16px">
        아래 두 가지를
        <br />
        전문가와 함께 완료해주세요
      </p>

      <section className="start_wrap">
        <button
          type="button"
          className={stepClass(state.otp)}
          onClick={goOtpLogin}
          disabled={state.otp}
        >
          <div className="flex_row_center g-20px">
            <div className="s_icon icon1" aria-hidden="true" />
            <div className="flex_col g-6px">
              <span className="fw-700 f-18px lh-140">전문가 확인(OTP)</span>
              <p className="lh-140 f-14px t-left word_wrap t-grey">
                {state.otp ? (
                  <span className="point d-block">✓ 인증완료</span>
                ) : (
                  <>
                    매장에서 받은 <b>6자리 인증번호</b>를 먼저 입력해주세요.
                  </>
                )}
              </p>
            </div>
          </div>
          <div className="s_arrow" aria-hidden="true" />
        </button>

        <button
          type="button"
          className={stepClass(state.listeningRecord)}
          onClick={completeListeningRecord}
          disabled={!state.otp || state.listeningRecord}
        >
          <div className="flex_row_center g-20px">
            <div className="s_icon icon2" aria-hidden="true" />
            <div className="flex_col g-6px">
              <span className="fw-700 f-18px lh-140">청취 상태 기록 연습</span>
              <p className="lh-140 f-14px t-left word_wrap t-grey">
                {state.otp
                  ? '전문가와 함께 기록 방법을 배워보세요.'
                  : 'OTP 인증 후 진행할 수 있어요'}
              </p>
            </div>
          </div>
          <div className="s_arrow" aria-hidden="true" />
        </button>

        <button
          type="button"
          className={stepClass(state.fittingGuide)}
          onClick={completeFittingGuide}
          disabled={!state.otp || state.fittingGuide}
        >
          <div className="flex_row_center g-20px">
            <div className="s_icon icon3" aria-hidden="true" />
            <div className="flex_col g-6px">
              <span className="fw-700 f-18px lh-140">첫 착용 적용 가이드</span>
              <p className="lh-140 f-14px t-left word_wrap t-grey">
                {state.otp
                  ? '보청기 착용법을 배워보세요.'
                  : 'OTP 인증 후 진행할 수 있어요'}
              </p>
            </div>
          </div>
          <div className="s_arrow" aria-hidden="true" />
        </button>
      </section>

      {stepError ? (
        <p className="input-error t-center mt-12px" role="alert">
          {stepError}
        </p>
      ) : null}
    </>
  );
}

export default Login;
