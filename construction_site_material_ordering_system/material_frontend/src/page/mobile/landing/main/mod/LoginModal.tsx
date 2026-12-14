const REDIRECT_URI = `${import.meta.env.VITE_APP_URL ?? ''}${import.meta.env.VITE_URL_PATH ?? ''}/auth/kakao/callback`;

const LoginModal = () => {
  // const loginWithKakao = (type: string) => {
  //   if (type === 'member') {
  //     localStorage.setItem('isMember', 'true');
  //   } else if (type === 'register') {
  //     localStorage.setItem('isMember', 'false');
  //   }
  //   const kakaoAuthUrl =
  //     `https://kauth.kakao.com/oauth/authorize?client_id=${import.meta.env.VITE_KAKAO_JS_KEY}` +
  //     `&redirect_uri=${REDIRECT_URI}` +
  //     `&response_type=code`;
  //   // `&scope=profile_nickname,account_email,phone_number`;
  //   // `&scope=account_email`;

  //   window.location.href = kakaoAuthUrl;
  // };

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
      <>
        <p className='t-center mod_p modal_text'>
          베타 버전 기간에는 카카오 계정을 통해서만
          <br />
          로그인 및 회원가입이 가능합니다.
          <br />
        </p>
        {/* <div className='login_btns_wrap'>
          <button
            className='login_btn color3 d'
            onClick={() => loginWithKakao('member')}
          >
            <span>로그인</span>
          </button>
          <button
            className='login_btn color1 e'
            onClick={() => loginWithKakao('register')}
          >
            <span>회원가입</span>
          </button>
        </div> */}

        <button className='custom-kakao-btn' onClick={loginWithKakao}>
          <span>카카오계정 로그인</span>
        </button>
      </>
    </>
  );
};

export default LoginModal;
