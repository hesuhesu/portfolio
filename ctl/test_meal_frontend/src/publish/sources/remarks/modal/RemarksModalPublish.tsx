import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';

const RemarksModalPublish = () => {
  return (
    <>
      <BasicModalPublish
        className='alert_modal'
        modalTitle='확인'
        modalText={'저장이 완료되었습니다.'}
        showTwoBtns
      />
      <BasicModalPublish
        className='alert_modal'
        modalTitle='확인'
        modalText={'선택하신 항목을 삭제하시겠습니까?'}
        showTwoBtns
      />
      <BasicModalPublish
        className='alert_modal'
        modalTitle='확인'
        modalText={'등록하시겠습니까?'}
        showTwoBtns
      />
    </>
  );
};

export default RemarksModalPublish;
