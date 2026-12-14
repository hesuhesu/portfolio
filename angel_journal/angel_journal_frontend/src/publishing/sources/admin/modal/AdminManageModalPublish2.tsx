import React, { useState } from 'react';
import AdminManagePublish1 from '../AdminManagePublish1';
import ReusableModalPublish, {
  ModalHeader,
} from '../../../common/components/modal/ResuableModalPublish';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';

const AdminManageModalPublish2 = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <>
      {/* 관리자페이지 - 관리 - 회원정보 관리 - 계정인증방법 설정 모달 */}
      <ReusableModalPublish
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        width='520px'
      >
        <ModalHeader
          title='계정인증방법 설정'
          onClose={handleCloseModal}
          className='t-center'
        />

        <div className='modal_body'>
          <div className='input_group flex_col_center mb-25px'>
            <span className='mb-0px t-center m-auto'>대상</span>
            <div className='checkbox_wrap flex_center mt-20px'>
              <div className='checkbox_group'>
                <input type='checkbox' className='my_checkbox' id='op1' />
                <label htmlFor='op1' className='login_label'>
                  SMS 찾기
                </label>
              </div>
              <div className='checkbox_group'>
                <input type='checkbox' className='my_checkbox' id='op2' />
                <label htmlFor='op2' className='login_label'>
                  이메일 찾기
                </label>
              </div>
            </div>
          </div>
          <div className='flex_row_between'>
            <div className='guide_text_wrap'>
              <div className='guide_icon' />
              <p>계정찾기에 사용할 방법을 선택 할 수 있습니다.</p>
            </div>

            <TotalBtnPublish
              btnText='저장'
              className='color1 color1_2 w-92px h-46px'
            />
          </div>
        </div>
      </ReusableModalPublish>

      <AdminManagePublish1 />
    </>
  );
};

export default AdminManageModalPublish2;
