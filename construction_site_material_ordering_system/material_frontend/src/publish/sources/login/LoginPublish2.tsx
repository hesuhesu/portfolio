const LoginPublish2 = () => {
  return (
    <>
      <div className='step_sec'>
        <div className='step_wrap'>
          <span>STEP</span>
          <b>1</b>
        </div>
        <div className='step_wrap active'>
          <span>STEP</span>
          <b>2</b>
        </div>
        <div className='step_wrap'>
          <span>STEP</span>
          <b>3</b>
        </div>
      </div>
      <h2>요청관리, 더이상 시간 뺏기지 마세요!</h2>
      <p>
        현장이 있다면 입장하기를,
        <br />
        없다면 생성하기를 눌러주세요!
      </p>
      <div className='btns_wrap'>
        <button className='login_btn line a'>
          <span>현장 입장하기</span>
        </button>
        <button className='login_btn color1 b'>
          <span>현장 생성하기</span>
        </button>
      </div>
    </>
  );
};

export default LoginPublish2;
