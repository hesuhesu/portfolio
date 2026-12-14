import React from 'react';
import LoginPublish from '../LoginPublish';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';

const LoginModalPublish = () => {
  return (
    <>
      <BasicModalPublish modalText='아이디와 비밀번호를 입력하세요.' />
      <LoginPublish />
    </>
  );
};

export default LoginModalPublish;
