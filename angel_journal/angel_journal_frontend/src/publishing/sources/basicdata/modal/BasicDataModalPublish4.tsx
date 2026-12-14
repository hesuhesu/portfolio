import React from 'react';
import BasicDataPublish4 from '../BasicDataPublish4';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';

const BasicDataModalPublish4 = () => {
  return (
    <>
      {/* 기본자료 - 맞춤처방관리 모달 */}
      {/* 저장 */}
      <BasicModalPublish
        modalText={'저장하시겠습니까?'}
        showOneBtn={false}
        showTwoBtns
      />
      <BasicModalPublish modalText={'저장이 완료되었습니다.'} />

      {/* 수정 중 다른 페이지 이동 */}
      <BasicModalPublish
        modalText={
          '작성된 내용이 저장되지 않았습니다.\n저장 후 이동하시겠습니까?'
        }
        showOneBtn={false}
        showTwoBtns
        TwoBtnsText1='아니오'
        TwoBtnsText2='예'
      />

      <BasicDataPublish4 />
    </>
  );
};

export default BasicDataModalPublish4;
