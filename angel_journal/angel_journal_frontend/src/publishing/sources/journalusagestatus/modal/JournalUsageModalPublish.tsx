import React from 'react';
import JournalUsageStatusPublish1 from '../JournalUsageStatusPublish1';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';

const JournalUsageModalPublish = () => {
  return (
    <>
      {/* 내보내기 */}
      <BasicModalPublish
        modalText={'선택한 ‘홍길동1, 홍길동2’ 선생님을\n내보내시겠습니까?'}
        showOneBtn={false}
        showTwoBtns
        TwoBtnsText1='아니오'
        TwoBtnsText2='예'
      />
      <BasicModalPublish
        modalText={'과거 근무하신 학교에서\n선생님을 내보냈습니다.'}
      />

      {/* 승인 */}
      <BasicModalPublish
        modalText={'선택한 ‘홍길동1, 홍길동2’ 선생님을\n승인 하시겠습니까?'}
        showOneBtn={false}
        showTwoBtns
        TwoBtnsText1='아니오'
        TwoBtnsText2='예'
      />

      {/* 반려 */}
      <BasicModalPublish
        modalText={'선택한 ‘홍길동1, 홍길동2’ 선생님을\n반려 하시겠습니까?'}
        showOneBtn={false}
        showTwoBtns
        TwoBtnsText1='아니오'
        TwoBtnsText2='예'
      />
      <JournalUsageStatusPublish1 />
    </>
  );
};

export default JournalUsageModalPublish;
