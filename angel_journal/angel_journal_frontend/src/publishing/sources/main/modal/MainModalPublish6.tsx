import React, { useState } from 'react';
import MainPublish1 from '../MainPublish1';
import ReusableModalPublish, {
  ModalHeader,
} from '../../../common/components/modal/ResuableModalPublish';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import TimePickerPublish from '../../../common/components/timepicker/TimePickerPublish';

const MainModalPublish6 = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [isModalOpen2, setIsModalOpen2] = useState(true);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);
  const handleOpenModal2 = () => setIsModalOpen2(true);
  const handleCloseModal2 = () => setIsModalOpen2(false);

  const [selectedStartTime, setSelectedStartTime] = useState<string>('');
  const [selectedEndTime, setSelectedEndTime] = useState<string>('');
  return (
    <>
      {/* 보건실 이용 확인증 */}
      <ReusableModalPublish
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        width='490px'
        className='border_none'
      >
        <ModalHeader
          title='보건실 이용 확인증'
          onClose={handleCloseModal}
          closeIconSrc={`${import.meta.env.VITE_URL_PATH}/assets/icons/modal_closed-icon-white.svg`}
          className='modal_header_color'
        />

        <div className='modal_body'>
          <div className='flex_end'>
            <div className='student_info_wrap flex_row_center'>
              <input type='text' className='my_input' value={1} />
              <span>학년</span>
              <input type='text' className='my_input' value={1} />
              <span>반</span>
              <input type='text' className='my_input' value={'홍길동'} />
            </div>
          </div>

          <div className='input_group'>
            <span>1. 증상 및 보건실 방문 이유</span>
            <input
              type='text'
              className='my_input h-44px modal_input'
              value={'발열의심, 발열, 38.4'}
              disabled
            />
          </div>
          <div className='input_group'>
            <span>2. 처치 및 처방</span>
            <input
              type='text'
              className='my_input h-44px modal_input'
              value={'보건지도'}
              disabled
            />
          </div>
          <div className='input_group'>
            <span>3. 이용시간</span>
            <div className='modal_card_contents_wrap2 flex_row_center'>
              <input type='text' className='my_input' />
              <span className='t-bold'>월</span>
              <input type='text' className='my_input' />
              <span className='t-bold'>일</span>
              <div className='time_select_wrap'>
                <TimePickerPublish
                  value={selectedStartTime}
                  onChange={(time) => setSelectedStartTime(time)}
                  inputClass='w-100px'
                />
                <span>-</span>
                <TimePickerPublish
                  value={selectedEndTime}
                  onChange={(time) => setSelectedEndTime(time)}
                  inputClass='w-100px'
                />
              </div>
            </div>
          </div>
          <p className='t-bold guide_text'>
            위와 같이 보건실 이용을 확인합니다.
            <br />
            증상이 호전되지 않거나 더 아플 경우 병원진료를 꼭 받기 바랍니다.
          </p>
          <span className='date-text'>2025년 8월 28일</span>
          <div className='sign_wrap flex_end'>
            <h6>보건교사&nbsp;</h6>
            <div className='name'></div>
            <span>(인)</span>
          </div>
        </div>

        <div className='modal_footer flex_end g-8px'>
          <TotalBtnPublish btnText='다운로드' className='excel w-92px' />
          <TotalBtnPublish btnText='인쇄' className='line w-92px' />
          <TotalBtnPublish btnText='수정' className='line w-92px' />
        </div>
      </ReusableModalPublish>

      {/* 건강관리쪽지 */}
      <ReusableModalPublish
        isOpen={isModalOpen2}
        onClose={handleCloseModal2}
        width='490px'
        className='border_none'
      >
        <ModalHeader
          title='건강관리쪽지'
          onClose={handleCloseModal2}
          closeIconSrc={`${import.meta.env.VITE_URL_PATH}/assets/icons/modal_closed-icon-white.svg`}
          className='modal_header_color'
        />

        <div className='modal_body'>
          <div className='flex_end'>
            <div className='student_info_wrap flex_row_center'>
              <input type='text' className='my_input' value={1} />
              <span>학년</span>
              <input type='text' className='my_input' value={1} />
              <span>반</span>
              <input type='text' className='my_input' value={'홍길동'} />
            </div>
          </div>

          <div className='input_group'>
            <span>1. 주증상</span>
            <input
              type='text'
              className='my_input h-44px modal_input'
              value={'발열의심, 발열, 38.4'}
              disabled
            />
          </div>
          <div className='input_group'>
            <span>2. 처치 받은 내용</span>
            <input
              type='text'
              className='my_input h-44px modal_input'
              value={'보건지도'}
              disabled
            />
          </div>
          <div className='input_group'>
            <span>3. 복통 시 건강관리 방법</span>
            <div className='textarea_wrap'>
              <textarea
                placeholder='건강상태를 입력해주세요.'
                className='my_textarea modal_textarea'
                value={`1.단순 복통일 경우 복무 마사지나 온찜질을 해주세요.\n2.자극적인 음식 및 차가운 음식 자제해주세요.\n3.소화가 잘 되는 음식을 조금씩 자주 섭취해주세요.\n4.충분한 휴식 및 안정을 취해주세요.`}
                disabled
              />
            </div>
          </div>
          <div className='input_group mb-40px'>
            <span className='mb-0px'>
              4. 증상이 호전되지 않거나 더 아플 경우 병원진료를 꼭 받기
              바랍니다.
            </span>
          </div>
          <span className='date-text'>2025년 8월 28일</span>
          <div className='sign_wrap flex_end'>
            <h6>보건교사&nbsp;</h6>
            <div className='name'></div>
            <span>(인)</span>
          </div>
        </div>

        <div className='modal_footer flex_end g-8px'>
          <TotalBtnPublish btnText='다운로드' className='excel w-92px' />
          <TotalBtnPublish btnText='인쇄' className='line w-92px' />
          <TotalBtnPublish btnText='수정' className='line w-92px' />
        </div>
      </ReusableModalPublish>
      <MainPublish1 />
    </>
  );
};

export default MainModalPublish6;
