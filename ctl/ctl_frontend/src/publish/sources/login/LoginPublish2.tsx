import { useState } from 'react';

const LoginPublish2 = () => {
  const [codeSent, setCodeSent] = useState(false);
  const [verified, setVerified] = useState(false);

  return (
    <>
      <h2 className='login_title mb-24px'>비밀번호 재설정</h2>

      <div className='findpw_step_wrap mb-36px'>
        <div className='step_item_wrap active'>
          <div className='step_num'>1</div>
          <span className='step_text'>본인 확인</span>
        </div>
        <div className='step_item_wrap'>
          <div className='step_num'>2</div>
          <span className='step_text'>재설정</span>
        </div>
      </div>

      <div className='input_wrap mb-24px'>
        <label className='input_label' htmlFor='findpw-id'>
          사용자 ID
        </label>
        <input
          id='findpw-id'
          name='id'
          type='text'
          className='my_input login'
          placeholder='사용자 ID를 입력해주세요.'
          autoComplete='id'
        />
      </div>
      <div className='input_wrap'>
        <label className='input_label' htmlFor='findpw-email'>
          이메일
        </label>
        <input
          id='findpw-email'
          name='email'
          type='email'
          className='my_input login'
          placeholder='이메일을 입력해주세요.'
          autoComplete='email'
        />
      </div>

      {codeSent && (
        <div className='code_input_wrap w-100 mt-20px'>
          <div className='blue_wrap mb-20px'>
            <span className='underline'>d***@ctlcustoms.com</span>로 인증번호를
            발송했습니다.
          </div>
          <div className='input_wrap'>
            <div className='flex_row_between_center'>
              <label className='input_label' htmlFor='findpw-code'>
                인증번호
              </label>
              <span className='code_time'>05:00</span>
            </div>
            <div className='input-group'>
              <input
                id='findpw-code'
                name='code'
                type='text'
                className='my_input login verify'
                placeholder='인증번호를 입력해주세요.'
                autoComplete='off'
              />
              <button
                type='button'
                className='basic_btn color1 verify_btn'
                onClick={() => setVerified(true)}
              >
                {verified ? '재발송' : '인증확인'}
              </button>
            </div>
            {verified && (
              <p id='login-password-error' className='error_msg' role='alert'>
                인증번호가 일치하지 않습니다.
              </p>
            )}
          </div>
        </div>
      )}

      <button
        type='button'
        name='login'
        className='login_btn color1 mt-36px'
        onClick={() => setCodeSent(true)}
      >
        {codeSent ? '인증 확인' : '인증번호 발송'}
      </button>

      <button type='button' name='findPassword' className='pw_find mt-24px'>
        ← 로그인으로 돌아가기
      </button>
    </>
  );
};

export default LoginPublish2;
