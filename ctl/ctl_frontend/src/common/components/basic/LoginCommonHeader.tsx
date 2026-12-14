const LoginCommonHeader = ({ step }: { step: number }) => {
  return (
    <div className='signup_step_wrap'>
      <article
        className={`signup_step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'done' : ''}`}
      >
        <div className='step_circle'>1</div>
        <span className='step_text'>본인인증</span>
      </article>
      <article
        className={`signup_step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'done' : ''}`}
      >
        <div className='step_circle'>2</div>
        <span className='step_text'>기본정보입력</span>
      </article>
      <article
        className={`signup_step ${step >= 3 ? 'active' : ''} ${step > 3 ? 'done' : ''}`}
      >
        <div className='step_circle'>3</div>
        <span className='step_text'>가입완료</span>
      </article>
    </div>
  );
};

export default LoginCommonHeader;
