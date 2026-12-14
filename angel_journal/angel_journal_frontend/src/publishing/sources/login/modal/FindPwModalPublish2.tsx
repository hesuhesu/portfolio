import React, { useState } from 'react';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';
import FindPwPublish1 from '../FindPwPublish1';

const FindPwModalPublish2 = () => {
  const [modalState, setModalState] = useState(0);

  const handleNextModal = () => {
    if (modalState < 3) {
      setModalState(modalState + 1);
    } else {
      setModalState(-1);
    }
  };

  if (modalState === -1) {
    return <FindPwPublish1 />;
  }
  return (
    // 이메일 주소로 찾기 탭 모달
    <>
      {/* 인증번호 받기 버튼 클릭시 모달 */}
      {modalState === 0 && (
        <BasicModalPublish
          modalText={'이메일을 입력 후\n인증번호 받기 버튼을 누르세요.'}
          onConfirm={handleNextModal}
        />
      )}
      {modalState === 1 && (
        <BasicModalPublish
          modalText={'이메일로 인증번호를 보냈습니다.'}
          onConfirm={handleNextModal}
        />
      )}
      {/* 비밀번호 찾기 버튼 클릭시 모달 */}
      {modalState === 2 && (
        <BasicModalPublish
          modalText={'인증번호가 잘못되었습니다.\n다시 인증하시기 바랍니다.'}
          onConfirm={handleNextModal}
        />
      )}
      {modalState === 3 && (
        <BasicModalPublish
          modalText={
            '이름, 이메일번호, 인증번호를\n모두 입력 후 아이디 찾기 버튼을 누르세요.'
          }
          onConfirm={handleNextModal}
        />
      )}
      <FindPwPublish1 />
    </>
  );
};

export default FindPwModalPublish2;
