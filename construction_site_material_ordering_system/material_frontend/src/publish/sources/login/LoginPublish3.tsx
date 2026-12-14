const LoginPublish3 = () => {
  return (
    <>
      <div className='step_sec'>
        <div className='step_wrap'>
          <span>STEP</span>
          <b>1</b>
        </div>
        <div className='step_wrap'>
          <span>STEP</span>
          <b>2</b>
        </div>
        <div className='step_wrap active'>
          <span>STEP</span>
          <b>3</b>
        </div>
      </div>
      <h2 className='flex_row_center g-12px'>
        AAA현장
        <button className='search-btn' />
      </h2>
      <p>
        팀원은 자재요청만 가능해요!
        <br />
        지급이나 구매, 다양한 데이터를
        <br />
        취급한다면 관리자로 입장하세요!
      </p>
      <div className='btns_wrap'>
        <button className='login_btn color2 c'>
          <span>관리자로 입장</span>
        </button>
        <button className='login_btn color1 b'>
          <span>팀원으로 입장</span>
        </button>
      </div>
    </>
  );
};

export default LoginPublish3;
