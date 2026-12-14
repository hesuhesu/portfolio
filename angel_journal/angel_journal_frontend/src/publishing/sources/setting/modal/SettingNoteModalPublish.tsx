import React, { useState } from 'react';
import SettingPublish1 from '../SettingPublish1';
import ReusableModalPublish, {
  ModalHeader,
} from '../../../common/components/modal/ResuableModalPublish';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';

const SettingNoteModalPublish = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <>
      {/* 건강관리 쪽지 관리 - 모달 */}
      {/* 주 증상 건강 관리 법 */}
      <ReusableModalPublish
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        width='740px'
      >
        <ModalHeader title='주 증상 건강 관리 법' onClose={handleCloseModal} />

        <div className='modal_body'>
          <p className='mini_title mb-10px'>주증상</p>
          <input type='text' className='my_input mb-20px' value={'피부증상'} />
          <p className='mini_title mb-10px'>건강 관리 법</p>
          <input
            type='text'
            className='my_input mb-10px bold_input'
            value={'복통 시 건강관리 방법'}
          />
          <div className='textarea_wrap mb-20px'>
            <textarea
              className='my_textarea setting_textarea'
              value={
                '1. 단순 복통일 경우 복무 마사지나 온찜질을 해주세요.\n2. 자극적인 음식 및 차가운 음식 자제해주세요.\n3. 소화가 잘 되는 음식을 조금씩 자주 섭취해주세요.\n4.충분한 휴식 및 안정을 취해주세요.'
              }
            ></textarea>
          </div>
          <div className='flex_end'>
            <TotalBtnPublish btnText='저장' className='color1 w-92px h-44px' />
          </div>
        </div>
      </ReusableModalPublish>

      {/* 선택 삭제 */}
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

      <SettingPublish1 />
    </>
  );
};

export default SettingNoteModalPublish;
