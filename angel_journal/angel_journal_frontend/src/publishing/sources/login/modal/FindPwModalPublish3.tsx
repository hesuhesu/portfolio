import React, { useState } from 'react';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';
import FindPwPublish2 from '../FindPwPublish2';

const FindPwModalPublish3 = () => {
  const [modalState, setModalState] = useState(0);

  const handleNextModal = () => {
    if (modalState < 1) {
      setModalState(modalState + 1);
    } else {
      setModalState(-1);
    }
  };

  if (modalState === -1) {
    return <FindPwPublish2 />;
  }
  return (
    <>
      {/* 비밀번호 재설정 버튼 클릭시 모달 */}
      {modalState === 0 && (
        <BasicModalPublish
          modalText={'신규 비밀번호가 일치 하지 않습니다.\n다시 입력해주세요.'}
          onConfirm={handleNextModal}
        />
      )}
      {modalState === 1 && (
        <BasicModalPublish
          modalText={
            '비밀번호 재설정이 완료되었습니다.\n해당 아이디로 로그인해주세요.'
          }
          onConfirm={handleNextModal}
        />
      )}
      <FindPwPublish2 />
    </>
  );
};

export default FindPwModalPublish3;
