import React, { useState } from 'react';
import BasicDataPublish3 from '../BasicDataPublish3';
import ReusableModalPublish, {
  ModalHeader,
} from '../../../common/components/modal/ResuableModalPublish';
import SelectBoxPublish from '../../../common/components/selectbox/SelectBoxPublish';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';

const BasicDataModalPublish3 = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <>
      {/* 기본자료 - 교직원 등록 및 현황 모달 */}
      {/* 교직원 등록 */}
      <ReusableModalPublish
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        width='544px'
      >
        <ModalHeader title='교직원 등록' onClose={handleCloseModal} />

        <div className='modal_body'>
          <div className='modal_card_contents_wrap3 mb-20px'>
            <span className='card_title'>일괄등록 다운로드</span>
            <p>
              1. 학년도를 먼저 선택해주세요.
              <br />
              2. 일괄등록을 다운로드 받아 형식에 맞게 작성 후 업로드 해주세요.
            </p>
          </div>

          <div className='input_group'>
            <span>학년도 선택</span>
            <div className='flex_row_center g-10px'>
              <SelectBoxPublish className='w-180px h-44px' />
              <TotalBtnPublish
                btnText='일괄등록 양식 다운로드'
                className='excel w-182px'
              />
            </div>
          </div>
          <div className='input_group mb-30px'>
            <span>요보호자 등록</span>
            <div className='flex_row_center g-8px'>
              <input type='text' className='my_input h-44px' />
              <TotalBtnPublish
                btnText='파일찾기'
                className='color2 w-92px h-44px'
              />
            </div>
          </div>

          <div className='flex_center'>
            <TotalBtnPublish
              btnText='파일 업로드'
              className='color1 w-110px h-46px'
            />
          </div>
        </div>
      </ReusableModalPublish>

      {/* 선택삭제 */}
      <BasicModalPublish
        modalText={
          '교직원 정보 삭제 시 해당 학생에 대해\n입력한 증상,처치 내역도 함께 삭제됩니다.\n선택한 교직원정보를 삭제하시겠습니까?'
        }
        showOneBtn={false}
        showTwoBtns
        TwoBtnsText1='아니오'
        TwoBtnsText2='예'
      />
      <BasicModalPublish modalText={'삭제가 완료되었습니다.'} />

      {/* 저장 */}
      <BasicModalPublish
        modalText={'저장하시겠습니까?'}
        showOneBtn={false}
        showTwoBtns
      />
      <BasicModalPublish modalText={'저장이 완료되었습니다.'} />

      <BasicDataPublish3 />
    </>
  );
};

export default BasicDataModalPublish3;
