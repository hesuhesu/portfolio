import React, { useState } from 'react';
import MainPublish1 from '../MainPublish1';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';

const MainModalPublish1 = () => {
  const [modalState, setModalState] = useState(0);

  const handleNextModal = () => {
    if (modalState < 1) {
      setModalState(modalState + 1);
    } else {
      setModalState(-1);
    }
  };

  if (modalState === -1) {
    return <MainPublish1 />;
  }
  return (
    <>
      {/* 맞춤처방 모달 */}
      {modalState === 0 && (
        <BasicModalPublish
          modalText={
            '‘빈혈의심, OOO, OOO, OOO …’ 에 대한\n처치 및 처방 ‘보건지도, 타이레놀, OO…’ 를\n맞춤 처방으로 등록했습니다.'
          }
          showOneBtn={false}
          showTwoBtns
          onConfirm={handleNextModal}
        />
      )}
      {/* 과거일지 모달 */}

      {modalState === 1 && (
        <BasicModalPublish
          modalText={
            '이 화면은 과거 기록입니다.\n오늘이 아닌  [00월00일]에\n기록하시겠습니까?'
          }
          showOneBtn={false}
          showTwoBtns
          onConfirm={handleNextModal}
        />
      )}
      <MainPublish1 />
    </>
  );
};

export default MainModalPublish1;
