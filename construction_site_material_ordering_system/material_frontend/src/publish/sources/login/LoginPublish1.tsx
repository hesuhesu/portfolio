const LoginPublish1 = () => {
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

      <p>카카오계정으로 로그인해주세요!</p>
      <button className='kakao-btn'>
        <span>카카오계정 로그인</span>
      </button>
    </>
  );
};

export default LoginPublish1;
