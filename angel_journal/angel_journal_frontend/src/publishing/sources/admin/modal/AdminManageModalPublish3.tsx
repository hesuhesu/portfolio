import React from 'react';
import AdminManagePublish2 from '../AdminManagePublish2';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';

const AdminManageModalPublish3 = () => {
  return (
    <>
      {/* 관리자페이지 - 관리 - 메인 배너 관리 - 모달 */}
      {/* 삭제 */}
      <BasicModalPublish
        modalText={'삭제하시겠습니까?'}
        showOneBtn={false}
        showTwoBtns
      />
      <BasicModalPublish modalText={'삭제가 완료되었습니다.'} />

      {/* 저장 */}
      <BasicModalPublish
        modalText={'저장하시겠습니까?'}
        showOneBtn={false}
        showTwoBtns
      />
      <BasicModalPublish modalText={'저장이 완료되었습니다.'} />
      <AdminManagePublish2 />
    </>
  );
};

export default AdminManageModalPublish3;
