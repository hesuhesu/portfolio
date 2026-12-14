const LoginPublish2 = () => {
  return (
    <>
      <section className="top_sec pt-20px pb-16px">
        <a className="login_text">
          <b>로그인</b>해주세요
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
        <button className="starting_btn g-20px done">
          <div className="flex_row_center g-20px">
            <div className="s_icon icon1" aria-hidden="true" />
            <div className="flex_col g-6px">
              <span className="fw-700 f-18px lh-140">전문가 확인(OTP)</span>
              <p className="lh-140 f-14px t-left word_wrap t-grey">
                <span className="point d-block">✓ 인증완료</span>
                다시 입력하려면 탭하세요.
              </p>
            </div>
          </div>

          <div className="s_arrow" aria-hidden="true" />
        </button>
        <button className="starting_btn g-20px done">
          <div className="flex_row_center g-20px">
            <div className="s_icon icon2" aria-hidden="true" />
            <div className="flex_col g-6px">
              <span className="fw-700 f-18px lh-140">청취 상태 기록 연습</span>
              <p className="lh-140 f-14px t-left word_wrap t-grey">
                전문가와 함께 기록 방법을 배워보세요.
              </p>
            </div>
          </div>

          <div className="s_arrow" aria-hidden="true" />
        </button>
        <button className="starting_btn g-20px done">
          <div className="flex_row_center g-20px">
            <div className="s_icon icon3" aria-hidden="true" />
            <div className="flex_col g-6px">
              <span className="fw-700 f-18px lh-140">첫 착용 적용 가이드</span>
              <p className="lh-140 f-14px t-left word_wrap t-grey">
                보청기 착용법을 배워보세요.
              </p>
            </div>
          </div>

          <div className="s_arrow" aria-hidden="true" />
        </button>
      </section>
    </>
  );
};

export default LoginPublish2;
