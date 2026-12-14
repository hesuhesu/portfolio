import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { isLoggedIn } from '@/common/utils/auth';
import { toAppPath } from '@/common/utils/routePath';
import { isLoginOnboardingComplete } from '@/page/login/loginOnboarding';

const SPLASH_DELAY_MS = 3000;

/** 앱 진입 스플래시 — 잠시 후 로그인/홈으로 이동 */
function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      const destination =
        isLoggedIn() && isLoginOnboardingComplete() ? 'home' : 'login';
      navigate(toAppPath(destination), { replace: true });
    }, SPLASH_DELAY_MS);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="splash_wrap">
      <div className="circle_wrap">
        <span className="ripple" aria-hidden="true" />
        <span className="ripple" aria-hidden="true" />
        <span className="ripple" aria-hidden="true" />
        <div className="splash_circle">
          <img
            alt="귀 아이콘"
            src={`${import.meta.env.BASE_URL}assets/icons/ear_ico.svg`}
          />
        </div>
      </div>

      <img
        alt="하나히어링 LOGO"
        src={`${import.meta.env.BASE_URL}assets/images/logo.svg`}
        className="logo mt-50px mb-25px zindex-10"
      />

      <p className="splash_slogan mb-24px">HEAR · CONNECT · LIVE</p>
      <p className="splash_text">
        세상의 모든 소리와 연결되는 곳,
        <br />
        <span className="point fw-700">하나히어링</span>이 함께합니다.
      </p>
    </div>
  );
}

export default Splash;
