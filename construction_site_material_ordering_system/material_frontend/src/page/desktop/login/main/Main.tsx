import { useEffect } from 'react';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { useResetData } from '../../../../common/hooks/useResetData';

const REDIRECT_URI = `${import.meta.env.VITE_APP_URL ?? ''}${import.meta.env.VITE_URL_PATH ?? ''}/auth/kakao/callback`;

const Main = () => {
  const { goToNavigation } = useGoToNavigation();
  const { resetData } = useResetData();

  useEffect(() => {
    resetData();
  }, []);

  const handleLogin = () => goToNavigation('login/selected_company', {}, false);

  const loginWithKakao = () => {
    const kakaoAuthUrl =
      `https://kauth.kakao.com/oauth/authorize?client_id=${import.meta.env.VITE_KAKAO_JS_KEY}` +
      `&redirect_uri=${REDIRECT_URI}` +
      `&response_type=code`;
    // `&scope=profile_nickname,account_email,phone_number`;
    // `&scope=account_email`;

    window.location.href = kakaoAuthUrl;
  };

  return (
    <>
      <div className='step_sec'>
        <div className='step_wrap active'>
          <span>STEP</span>
          <b>1</b>
        </div>
        <div className='step_wrap'>
          <span>STEP</span>
          <b>2</b>
        </div>
        <div className='step_wrap'>
          <span>STEP</span>
          <b>3</b>
        </div>
      </div>
      <h2>이대리의 자재요청</h2>
      {/* <div className='step_wrap' onClick={handleLogin}>
        <span>STEP</span>
        <b>1</b>
      </div> */}
      <p>카카오계정으로 로그인해주세요!</p>
      <button className='kakao-btn' onClick={loginWithKakao}>
        <span>카카오계정 로그인</span>
      </button>
    </>
  );
};

export default Main;
