import React, { useState } from 'react';
import BasicModal2Publish from '../../../common/components/modal/BasicModal2Publish';
import SignUpPublish1 from '../SignUpPublish1';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';

const SignUpModalPublish = () => {
  const [modalState, setModalState] = useState(0);

  const handleNextModal = () => {
    if (modalState < 3) {
      setModalState(modalState + 1);
    } else {
      setModalState(-1);
    }
  };

  if (modalState === -1) {
    return <SignUpPublish1 />;
  }

  return (
    <>
      {modalState === 0 && <BasicModal2Publish onConfirm={handleNextModal} />}
      {modalState === 1 && (
        <BasicModalPublish
          modalText={'천사방 계정이 없습니다.'}
          onConfirm={handleNextModal}
        />
      )}
      {/* 천사방 계정인증 모달 */}
      {modalState === 2 && (
        <BasicModalPublish
          modalText={'계정 인증 되었습니다.'}
          onConfirm={handleNextModal}
        />
      )}
      {modalState === 3 && (
        <BasicModalPublish
          modalText={'계정 인증 실패했습니다.'}
          onConfirm={handleNextModal}
        />
      )}
      <SignUpPublish1 />
    </>
  );
};

export default SignUpModalPublish;
