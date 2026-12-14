import React, { useState } from 'react';
import AdminManagePublish4 from '../AdminManagePublish4';
import ReusableModalPublish, {
  ModalHeader,
} from '../../../common/components/modal/ResuableModalPublish';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';

const AdminManageModalPublish4 = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <>
      {/* 관리자페이지 - 관리 - 의약품 등록 요청 관리 모달 */}
      <ReusableModalPublish
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        width='520px'
      >
        <ModalHeader title='반려 사유' onClose={handleCloseModal} />

        <div className='modal_body'>
          <div className='input_group'>
            <span>반려 사유 내용</span>
            <div className='textarea_wrap'>
              <textarea
                placeholder='반려 사유를 입력해주세요.'
                className='my_textarea mh-200px'
              />
            </div>
          </div>
          <div className='flex_end g-10px'>
            <TotalBtnPublish btnText='취소' className='line w-92px h-46px' />
            <TotalBtnPublish
              btnText='저장'
              className='color1 color1_2 w-92px h-46px'
            />
          </div>
        </div>
      </ReusableModalPublish>
      <AdminManagePublish4 />
    </>
  );
};

export default AdminManageModalPublish4;
