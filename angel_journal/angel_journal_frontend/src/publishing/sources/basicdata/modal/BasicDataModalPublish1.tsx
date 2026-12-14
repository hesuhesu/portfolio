import React from 'react';
import BasicDataPublish1 from '../BasicDataPublish1';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';

const BasicDataModalPublish1 = () => {
  return (
    <>
      {/* 기본자료 - 학생/요보호자 등록 모달 */}
      {/* 전출, 전출 취소 */}
      <BasicModalPublish
        modalText={'선택한 학생을 전출하시겠습니까?'}
        showOneBtn={false}
        showTwoBtns
      />
      <BasicModalPublish
        modalText={'선택한 학생을\n전출 취소하시겠습니까?'}
        showOneBtn={false}
        showTwoBtns
        TwoBtnsText1='아니오'
        TwoBtnsText2='예'
      />

      {/* 선택삭제 */}
      <BasicModalPublish
        modalText={
          '선택한 학생 명단을 삭제합니다.\n증상, 처치 기록이 있는 학생은\n삭제되지 않습니다.'
        }
        showOneBtn={false}
        showTwoBtns
        TwoBtnsText1='아니오'
        TwoBtnsText2='예'
      />
      <BasicModalPublish
        modalText={
          '총 00명 중 00명이 삭제되었습니다.\n남은 명단은 기록을 먼저 삭제 후\n다시 시도해주세요.'
        }
      />

      {/* 저장 */}
      <BasicModalPublish
        modalText={'저장하시겠습니까?'}
        showOneBtn={false}
        showTwoBtns
      />
      <BasicModalPublish modalText={'저장이 완료되었습니다.'} />

      <BasicDataPublish1 />
    </>
  );
};

export default BasicDataModalPublish1;
