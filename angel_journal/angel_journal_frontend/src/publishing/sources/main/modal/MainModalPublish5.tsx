import React from 'react';
import MainPublish1 from '../MainPublish1';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';

const MainModalPublish5 = () => {
  return (
    <>
      <BasicModalPublish
        modalText='이미지를 저장하시겠습니까?'
        showOneBtn={false}
        showTwoBtns
      />
      <MainPublish1 />
    </>
  );
};

export default MainModalPublish5;
