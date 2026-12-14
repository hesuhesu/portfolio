import React, { useState } from 'react';
import MainPublish1 from '../MainPublish1';
import ReusableModalPublish, {
  ModalHeader,
} from '../../../common/components/modal/ResuableModalPublish';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';

const MainModalPublish9 = () => {
  //MainModalPublish4에서 파생 -> 디자인 수정으로 인한 라디오 버튼 탭처럼 case로 구분, 상태 관리 구조 수정 편하게 하셔도 됩니다
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [selectedOption, setSelectedOption] = useState('option1'); // 기본값: 학생
  const [staffType, setStaffType] = useState('option7'); // 교원/직원

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  // flex_row 부분만 조건부 렌더링
  const renderFlexRowContent = () => {
    switch (selectedOption) {
      case 'option1': // 학생
        return (
          <div className='flex_row'>
            <input
              type='text'
              className='my_input w-70px h-44px mr-8px'
              placeholder='학년'
            />
            <input
              type='text'
              className='my_input w-100px h-44px mr-8px'
              placeholder='반'
            />
            <input
              type='text'
              className='my_input w-57px h-44px mr-8px'
              placeholder='번호'
            />
            <input
              type='text'
              className='my_input w-100px h-44px'
              placeholder='이름'
            />
            <div className='radio_wrap me-15px'>
              <div className='radio_group'>
                <input type='radio' id='op5' name='options2' />
                <label htmlFor='op5'>남성</label>
              </div>
              <div className='radio_group'>
                <input type='radio' id='op6' name='options2' />
                <label htmlFor='op6'>여성</label>
              </div>
            </div>
          </div>
        );
      case 'option2': // 교직원
        return (
          <div className='flex_col'>
            <div className='input_group'>
              <span className='mb-15px'>교원/직원</span>
              <div className='radio_wrap'>
                <div className='radio_group'>
                  <input
                    type='radio'
                    id='op7'
                    name='options3'
                    value='option7'
                    checked={staffType === 'option7'}
                    onChange={(e) => setStaffType(e.target.value)}
                  />
                  <label htmlFor='op7'>교원</label>
                </div>
                <div className='radio_group'>
                  <input
                    type='radio'
                    id='op8'
                    name='options3'
                    value='option8'
                    checked={staffType === 'option8'}
                    onChange={(e) => setStaffType(e.target.value)}
                  />
                  <label htmlFor='op8'>직원</label>
                </div>
              </div>
            </div>

            {staffType === 'option7' ? (
              // 교원 선택 시
              <div className='flex_row'>
                <input
                  type='text'
                  className='my_input w-70px h-44px mr-8px'
                  placeholder='학년'
                />
                <input
                  type='text'
                  className='my_input w-134px h-44px mr-8px'
                  placeholder='반'
                />
                <input
                  type='text'
                  className='my_input w-132px h-44px'
                  placeholder='이름'
                />

                <div className='radio_wrap me-15px'>
                  <div className='radio_group'>
                    <input type='radio' id='op9' name='options4' />
                    <label htmlFor='op9'>남성</label>
                  </div>

                  <div className='radio_group'>
                    <input type='radio' id='op10' name='options4' />
                    <label htmlFor='op10'>여성</label>
                  </div>
                </div>
              </div>
            ) : (
              // 직원 선택 시
              <div className='flex_row'>
                <input
                  type='text'
                  className='my_input w-180px h-44px'
                  placeholder='이름'
                />
                <div className='radio_wrap me-15px'>
                  <div className='radio_group'>
                    <input type='radio' id='op11' name='options2' />
                    <label htmlFor='op11'>남성</label>
                  </div>

                  <div className='radio_group'>
                    <input type='radio' id='op12' name='options2' />
                    <label htmlFor='op12'>여성</label>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      case 'option3': // 외부학생
        return (
          <div className='flex_row'>
            <input
              type='text'
              className='my_input w-240px h-44px mr-8px'
              placeholder='학년'
            />
            <input
              type='text'
              className='my_input w-100px h-44px'
              placeholder='이름'
            />
            <div className='radio_wrap me-15px'>
              <div className='radio_group'>
                <input type='radio' id='op13' name='options2' />
                <label htmlFor='op13'>남성</label>
              </div>

              <div className='radio_group'>
                <input type='radio' id='op14' name='options2' />
                <label htmlFor='op14'>여성</label>
              </div>
            </div>
          </div>
        );
      case 'option4': // 기타외부인
        return (
          <div className='flex_row'>
            <input
              type='text'
              className='my_input w-180px h-44px'
              placeholder='이름'
            />
            <div className='radio_wrap me-15px'>
              <div className='radio_group'>
                <input type='radio' id='op15' name='options2' />
                <label htmlFor='op15'>남성</label>
              </div>

              <div className='radio_group'>
                <input type='radio' id='op16' name='options2' />
                <label htmlFor='op16'>여성</label>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  // modal_card_contents_wrap 밖의 컨텐츠 조건부 렌더링
  const renderAdditionalContent = () => {
    switch (selectedOption) {
      case 'option1': // 학생
        return (
          <>
            <div className='input_group'>
              <span>학생개인번호</span>
              <input
                type='text'
                className='my_input h-44px'
                placeholder='생략 가능합니다.'
              />
            </div>
            <div className='input_group'>
              <span className='mb-0px'>요보호 / 특수 학생</span>
              <div className='checkbox_wrap'>
                <div className='checkbox_group '>
                  <input type='checkbox' className='my_checkbox' id='op17' />
                  <label htmlFor='op17' className='login_label'>
                    요보호
                  </label>
                </div>
                <div className='checkbox_group'>
                  <input type='checkbox' className='my_checkbox' id='op18' />
                  <label htmlFor='op18' className='login_label'>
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
          </>
        );
      case 'option2': // 교직원
        return (
          <>
            <div className='input_group'>
              <span>부서 및 소속</span>
              <input
                type='text'
                className='my_input h-44px'
                placeholder='예) 2학년 부장, 과학, 국어'
              />
            </div>
            <div className='input_group'>
              <span className='mb-0px'>요보호 학생</span>
              <div className='checkbox_wrap'>
                <div className='checkbox_group '>
                  <input type='checkbox' className='my_checkbox' id='op19' />
                  <label htmlFor='op19' className='login_label'>
                    요보호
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
          </>
        );
      case 'option3': // 외부학생
        return (
          <>
            <div className='input_group'>
              <span className='mb-0px'>요보호 / 특수 학생</span>
              <div className='checkbox_wrap'>
                <div className='checkbox_group '>
                  <input type='checkbox' className='my_checkbox' id='op20' />
                  <label htmlFor='op20' className='login_label'>
                    요보호
                  </label>
                </div>
                <div className='checkbox_group'>
                  <input type='checkbox' className='my_checkbox' id='op21' />
                  <label htmlFor='op21' className='login_label'>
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
          </>
        );
      case 'option4': // 기타외부인
        return (
          <div className='input_group'>
            <span>비고</span>
            <input
              type='text'
              className='my_input h-44px'
              placeholder='예) 6-2-1 어머니(참관수업)'
            />
          </div>
        );
      default:
        return null;
    }
  };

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
                <input
                  type='radio'
                  id='op1'
                  name='options'
                  value='option1'
                  checked={selectedOption === 'option1'}
                  onChange={(e) => setSelectedOption(e.target.value)}
                />
                <label htmlFor='op1'>학생</label>
              </div>
              <div className='radio_group'>
                <input
                  type='radio'
                  id='op2'
                  name='options'
                  value='option2'
                  checked={selectedOption === 'option2'}
                  onChange={(e) => setSelectedOption(e.target.value)}
                />
                <label htmlFor='op2'>교직원</label>
              </div>
              <div className='radio_group'>
                <input
                  type='radio'
                  id='op3'
                  name='options'
                  value='option3'
                  checked={selectedOption === 'option3'}
                  onChange={(e) => setSelectedOption(e.target.value)}
                />
                <label htmlFor='op3'>외부학생</label>
              </div>
              <div className='radio_group'>
                <input
                  type='radio'
                  id='op4'
                  name='options'
                  value='option4'
                  checked={selectedOption === 'option4'}
                  onChange={(e) => setSelectedOption(e.target.value)}
                />
                <label htmlFor='op4'>기타외부인</label>
              </div>
            </div>
            {renderFlexRowContent()}
          </div>
          {renderAdditionalContent()}
        </div>

        <div className='modal_footer flex_end'>
          <TotalBtnPublish btnText='추가' className='color1 w-92px' />
        </div>
      </ReusableModalPublish>
      <MainPublish1 />
    </>
  );
};

export default MainModalPublish9;
