import React, { useState } from 'react';
import MainPublish1 from '../MainPublish1';
import ReusableModalPublish, {
  ModalHeader,
} from '../../../common/components/modal/ResuableModalPublish';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';

const MainModalPublish4 = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);
  return (
    <>
      <ReusableModalPublish
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        width='561px'
      >
        <ModalHeader title='학생 추가' onClose={handleCloseModal} />

        <div className='modal_body'>
          <div className='modal_card_contents_wrap mb-15px'>
            <div className='radio_wrap mb-18px'>
              <div className='radio_group'>
                <input type='radio' id='op1' name='options' value='option1' />
                <label htmlFor='op1'>학생</label>
              </div>
              <div className='radio_group'>
                <input type='radio' id='op2' name='options' value='option2' />
                <label htmlFor='op2'>교직원</label>
              </div>
              <div className='radio_group'>
                <input type='radio' id='op3' name='options' value='option3' />
                <label htmlFor='op3'>외부학생</label>
              </div>
              <div className='radio_group'>
                <input type='radio' id='op4' name='options' value='option4' />
                <label htmlFor='op4'>기타외부인</label>
              </div>
            </div>
            <div className='flex_row'>
              <input
                type='text'
                className='my_input w-70px mr-8px'
                placeholder='학년'
              />
              <input
                type='text'
                className='my_input w-100px mr-8px'
                placeholder='반'
              />
              <input
                type='text'
                className='my_input w-57px mr-8px'
                placeholder='번호'
              />
              <input
                type='text'
                className='my_input w-100px'
                placeholder='이름'
              />
              <div className='radio_wrap me-15px'>
                <div className='radio_group'>
                  <input
                    type='radio'
                    id='op5'
                    name='options2'
                    value='option5'
                  />
                  <label htmlFor='op5'>남성</label>
                </div>
                <div className='radio_group'>
                  <input
                    type='radio'
                    id='op6'
                    name='options2'
                    value='option6'
                  />
                  <label htmlFor='op6'>여성</label>
                </div>
              </div>
            </div>
          </div>
          <div className='input_group'>
            <span>학생개인번호</span>
            <input
              type='text'
              className='my_input h-38px'
              placeholder='생략 가능합니다.'
            />
          </div>
          <div className='input_group'>
            <span className='mb-0px'>요보호 / 특수 학생</span>
            <div className='checkbox_wrap'>
              <div className='checkbox_group '>
                <input type='checkbox' className='my_checkbox' id='op1' />
                <label htmlFor='op1' className='login_label'>
                  요보호
                </label>
              </div>
              <div className='checkbox_group'>
                <input type='checkbox' className='my_checkbox' id='op2' />
                <label htmlFor='op2' className='login_label'>
                  특수반
                </label>
              </div>
            </div>
          </div>
          <div className='input_group'>
            <span>건강상태</span>
            <div className='textarea_wrap'>
              <textarea
                placeholder='건강상태를 입력해주세요.'
                className='my_textarea mh-123px'
              />
            </div>
          </div>
          <div className='input_group'>
            <span>주의사항</span>
            <div className='textarea_wrap'>
              <textarea
                placeholder='주의사항을 입력해주세요.'
                className='my_textarea mh-123px'
              />
            </div>
          </div>
        </div>

        <div className='modal_footer flex_end'>
          <TotalBtnPublish btnText='추가' className='color1 w-92px' />
        </div>
      </ReusableModalPublish>
      <MainPublish1 />
    </>
  );
};

export default MainModalPublish4;
