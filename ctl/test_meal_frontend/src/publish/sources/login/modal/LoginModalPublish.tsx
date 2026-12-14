import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';

const LoginModalPublish = () => {
  return (
    <>
      <BasicModalPublish
        className='alert_modal'
        modalTitle='확인'
        modalText={'인증번호를 전송했습니다.'}
        showTwoBtns
      />
      <BasicModalPublish
        className='alert_modal'
        modalTitle='확인'
        modalText={'인증이 완료되었습니다.\n새 비밀번호를 설정해주세요.'}
        showTwoBtns
      />
    </>
  );
};

export default LoginModalPublish;
