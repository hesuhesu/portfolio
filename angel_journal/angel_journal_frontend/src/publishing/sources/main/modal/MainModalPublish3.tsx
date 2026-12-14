import React, { useState } from 'react';
import MainPublish1 from '../MainPublish1';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import ReusableModalPublish, {
  ModalHeader,
} from '../../../common/components/modal/ResuableModalPublish';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';

const MainModalPublish3 = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <>
      <ReusableModalPublish
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        width='435px'
      >
        <ModalHeader title='일지 복사' onClose={handleCloseModal} />

        <div className='modal_body'>
          <div className='input_group'>
            <span className='mb-0px'>일지 이동/복사</span>
            <div className='checkbox_wrap'>
              <div className='checkbox_group '>
                <input type='checkbox' className='my_checkbox' id='op1' />
                <label htmlFor='op1' className='login_label'>
                  이동
                </label>
              </div>
              <div className='checkbox_group'>
                <input type='checkbox' className='my_checkbox' id='op2' />
                <label htmlFor='op2' className='login_label'>
                  복사
                </label>
              </div>
            </div>
          </div>
          <div className='input_group mb-0px'>
            <span>기간 선택</span>
            <div className='flex_row_center'>
              <div className='input_date_group'>
                <span className='date_icon' />
                <input
                  type='text'
                  className='my_input w-150px h-44px'
                  readOnly
                  placeholder='날짜 선택'
                />
              </div>
              <span className='my-5px'>-</span>
              <div className='input_date_group'>
                <span className='date_icon' />
                <input
                  type='text'
                  className='my_input w-150px h-44px'
                  readOnly
                  placeholder='날짜 선택'
                />
              </div>
              <TotalBtnPublish
                btnText='이동'
                className='color1 w-64px me-10px'
              />
            </div>
          </div>
        </div>
      </ReusableModalPublish>

      <BasicModalPublish
        modalText={'2024.10.04 기록을\n2024.10.03 로 이동합니다.'}
        showOneBtn={false}
        showTwoBtns
      />
      <BasicModalPublish
        modalText={
          '기록을 선택하지 않으면\n전체 기록이 복사(이동) 됩니다.\n전체 기록을 복사(이동) 하시겠습니까?'
        }
        showOneBtn={false}
        showTwoBtns
      />
      <MainPublish1 />
    </>
  );
};

export default MainModalPublish3;
