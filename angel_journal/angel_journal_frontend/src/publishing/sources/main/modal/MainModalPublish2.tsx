import React, { useRef, useState } from 'react';
import MainModalPublish1 from './MainModalPublish1';
import BasicModal2Publish from '../../../common/components/modal/BasicModal2Publish';
import MainPublish1 from '../MainPublish1';
import ReusableModalPublish, {
  ModalHeader,
} from '../../../common/components/modal/ResuableModalPublish';
import SelectBoxPublish from '../../../common/components/selectbox/SelectBoxPublish';
import CalendarPublish from '../../../common/components/calender/CalenderPublish';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';

const MainModalPublish2 = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const formatDateToString = (date: Date | null) => {
    if (!date) return '';
    return `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
  };

  const handleInputClick = () => {
    setIsCalendarOpen(true);
  };

  const handleDateSelect = (date: Date | null) => {
    setSelectedDate(date);
    setIsCalendarOpen(false);
  };

  const getInputPosition = () => {
    if (inputRef.current) {
      const rect = inputRef.current.getBoundingClientRect();
      return {
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
      };
    }
    return undefined;
  };

  return (
    <>
      <ReusableModalPublish
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        width='675px'
      >
        <ModalHeader title='엑셀출력 옵션 설정' onClose={handleCloseModal} />

        <div className='modal_body'>
          <div className='input_group'>
            <span>출력 대상</span>
            <SelectBoxPublish className='w-150px' />
          </div>
          <div className='flex_row'>
            <div className='input_group w-fit'>
              <span>기간</span>
              <div className='flex_row'>
                <SelectBoxPublish className='w-120px mr-10px' />
                <SelectBoxPublish className='w-120px' />
              </div>
            </div>
            <div className='input_group me-10px'>
              <span>날짜</span>
              <div className='flex_row_center'>
                <div className='flex_row'>
                  <div className='input_date_group'>
                    <span className='date_icon' />
                    {/* 캘린더 컴포넌트, 인풋 수정 필요 */}
                    <input
                      type='text'
                      className='my_input w-150px h-44px'
                      ref={inputRef}
                      value={formatDateToString(selectedDate)}
                      onClick={handleInputClick}
                      readOnly
                      placeholder='날짜 선택'
                    />
                  </div>
                  <CalendarPublish
                    isOpen={isCalendarOpen}
                    onClose={() => setIsCalendarOpen(false)}
                    onDateSelect={handleDateSelect}
                    selectedDate={selectedDate}
                    position={getInputPosition()}
                    inputRef={inputRef}
                  />
                </div>
                <span className='my-5px'>-</span>
                <div className='flex_row'>
                  <div className='input_date_group'>
                    <span className='date_icon' />
                    <input
                      type='text'
                      className='my_input w-150px h-44px'
                      ref={inputRef}
                      value={formatDateToString(selectedDate)}
                      onClick={handleInputClick}
                      readOnly
                      placeholder='날짜 선택'
                    />
                  </div>

                  <CalendarPublish
                    isOpen={isCalendarOpen}
                    onClose={() => setIsCalendarOpen(false)}
                    onDateSelect={handleDateSelect}
                    selectedDate={selectedDate}
                    position={getInputPosition()}
                    inputRef={inputRef}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className='flex_row'>
            <div className='input_group'>
              <span>출력 속성</span>
              <div className='flex_row_center'>
                <SelectBoxPublish className='w-150px mr-10px' />
                <SelectBoxPublish className='w-150px' />
                <div className='checkbox_wrap mt-0px me-15px'>
                  <div className='checkbox_group '>
                    <input type='checkbox' className='my_checkbox' id='op1' />
                    <label htmlFor='op1' className='login_label'>
                      처치자 표시
                    </label>
                  </div>
                  <div className='checkbox_group'>
                    <input type='checkbox' className='my_checkbox' id='op2' />
                    <label htmlFor='op2' className='login_label'>
                      교직원 포함
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className='input_group'>
            <span>기간</span>
            <div className='flex_row'>
              <SelectBoxPublish className='w-150px mr-10px' />
              <input type='text' className='my_input w-150px h-44px mr-10px' />
              <input type='text' className='my_input w-150px h-44px mr-10px' />
              <input type='text' className='my_input w-150px h-44px mr-10px' />
            </div>

            <div className='checkbox_group mt-18px'>
              <input type='checkbox' className='my_checkbox' id='op3' />
              <label htmlFor='op3' className='login_label'>
                전결
              </label>
            </div>
          </div>
        </div>

        <div className='modal_footer'>
          <div className='flex_row_between'>
            <div className='guide_text_wrap mb-28px'>
              <div className='guide_icon'></div>
              <p>
                1. 결재 기안 서류로 사용할 수 있습니다.
                <br />
                2. 학교 상황에 맞게 옵션을 설정하여 엑셀 파일로 다운 받을 수
                있습니다.
              </p>
            </div>
            <TotalBtnPublish
              btnText='엑셀 다운로드'
              className='excel w-123px h-46px'
            />
          </div>
        </div>
      </ReusableModalPublish>
      <MainPublish1 />
    </>
  );
};

export default MainModalPublish2;
