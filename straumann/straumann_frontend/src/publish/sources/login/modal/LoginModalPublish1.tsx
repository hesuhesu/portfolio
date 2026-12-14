import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';
import LoginPublish2 from '../LoginPublish2';

const LoginModalPublish1 = () => {
  return (
    <>
      <BasicModalPublish
        className='alert_modal'
        modalTitle='확인'
        modalText='인증 요청되었습니다.'
      />
      <BasicModalPublish
        className='alert_modal'
        modalTitle='확인'
        modalText='인증 완료되었습니다.'
      />
      <BasicModalPublish
        className='alert_modal'
        modalTitle='확인'
        modalText='비밀번호를 등록하시겠습니까?'
        showOneBtn={false}
        showTwoBtns
      />
      <LoginPublish2 />
    </>
  );
};

export default LoginModalPublish1;
