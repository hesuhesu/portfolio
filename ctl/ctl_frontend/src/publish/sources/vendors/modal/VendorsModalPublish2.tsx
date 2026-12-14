import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';

const VendorsModalPublish2 = () => {
  return (
    <>
      <BasicModalPublish
        className='alert_modal'
        modalTitle='확인'
        modalText={'‘LG전자’ 업체를 삭제하시겠습니까?'}
        showTwoBtns
      />
      <BasicModalPublish
        className='alert_modal'
        modalTitle='확인'
        modalText={'해당 템플릿을 삭제하시겠습니까?'}
        showTwoBtns
      />
    </>
  );
};

export default VendorsModalPublish2;
