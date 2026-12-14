import React, { useState } from 'react';
import DrugRegisterPublish from '../DrugRegisterPublish';
import ReusableModalPublish, {
  ModalHeader,
} from '../../../common/components/modal/ResuableModalPublish';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import SelectBoxPublish from '../../../common/components/selectbox/SelectBoxPublish';

const DrugModalPublish2 = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [isModalOpen2, setIsModalOpen2] = useState(true);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);
  const handleOpenModal2 = () => setIsModalOpen2(true);
  const handleCloseModal2 = () => setIsModalOpen2(false);

  return (
    <>
      {/* 사용할 약품 등록 */}
      <ReusableModalPublish
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        width='520px'
      >
        <ModalHeader title='사용할 약품 등록' onClose={handleCloseModal} />

        <div className='modal_body'>
          <div className='modal_card_contents_wrap2 pd_14_15 mb-20px'>
            <span className='card_title'>정식 약품명</span>
            <span className='point'>헥사메딘액100ml</span>
          </div>
          <div className='flex_row g-12px'>
            <div className='input_group'>
              <span>약칭</span>
              <input type='text' className='my_input h-44px' />
            </div>
            <div className='input_group w-fit'>
              <span>1회 사용량</span>
              <input type='text' className='my_input h-44px w-120px' />
            </div>
            <div className='input_group w-fit'>
              <span>단위</span>
              <SelectBoxPublish className='w-120px' />
            </div>
          </div>
          <div className='input_group'>
            <span>사용기한</span>
            <input type='text' className='my_input h-44px' />
          </div>
          <div className='input_group'>
            <div className='flex_row_between_center'>
              <span className='input_span_title'>
                계통별 사용처<span className='sub_text'>(다중선택가능)</span>
              </span>
              <span className='sub_right_text'>
                해당 약품은 사용처에 등록한 곳에만 뜹니다.
              </span>
            </div>

            <div className='bg_wwrap mt-10px pd-20px '>
              <div className='checkbox_sec_grid2'>
                <div className='checkbox_group '>
                  <input type='checkbox' className='my_checkbox' id='op1' />
                  <label htmlFor='op1' className='popup_check_label'>
                    외상
                  </label>
                </div>
                <div className='checkbox_group'>
                  <input type='checkbox' className='my_checkbox' id='op2' />
                  <label htmlFor='op2' className='popup_check_label'>
                    두통
                  </label>
                </div>
                <div className='checkbox_group'>
                  <input type='checkbox' className='my_checkbox' id='op3' />
                  <label htmlFor='op3' className='popup_check_label'>
                    호흡기
                  </label>
                </div>
                <div className='checkbox_group'>
                  <input type='checkbox' className='my_checkbox' id='op4' />
                  <label htmlFor='op4' className='popup_check_label'>
                    소화기
                  </label>
                </div>
                <div className='checkbox_group'>
                  <input type='checkbox' className='my_checkbox' id='op5' />
                  <label htmlFor='op5' className='popup_check_label'>
                    피부과
                  </label>
                </div>
                <div className='checkbox_group'>
                  <input type='checkbox' className='my_checkbox' id='op6' />
                  <label htmlFor='op6' className='popup_check_label'>
                    안과
                  </label>
                </div>
                <div className='checkbox_group'>
                  <input type='checkbox' className='my_checkbox' id='op7' />
                  <label htmlFor='op7' className='popup_check_label'>
                    근골격계
                  </label>
                </div>
                <div className='checkbox_group'>
                  <input type='checkbox' className='my_checkbox' id='op8' />
                  <label htmlFor='op8' className='popup_check_label'>
                    이비인후
                  </label>
                </div>
                <div className='checkbox_group'>
                  <input type='checkbox' className='my_checkbox' id='op9' />
                  <label htmlFor='op9' className='popup_check_label'>
                    비뇨생식
                  </label>
                </div>
                <div className='checkbox_group'>
                  <input type='checkbox' className='my_checkbox' id='op10' />
                  <label htmlFor='op10' className='popup_check_label'>
                    구강치아
                  </label>
                </div>
                <div className='checkbox_group'>
                  <input type='checkbox' className='my_checkbox' id='op11' />
                  <label htmlFor='op11' className='popup_check_label'>
                    순환기
                  </label>
                </div>
                <div className='checkbox_group'>
                  <input type='checkbox' className='my_checkbox' id='op12' />
                  <label htmlFor='op12' className='popup_check_label'>
                    신경계
                  </label>
                </div>
                <div className='checkbox_group'>
                  <input type='checkbox' className='my_checkbox' id='op13' />
                  <label htmlFor='op13' className='popup_check_label'>
                    감염병
                  </label>
                </div>
                <div className='checkbox_group'>
                  <input type='checkbox' className='my_checkbox' id='op14' />
                  <label htmlFor='op14' className='popup_check_label'>
                    내분비
                  </label>
                </div>
                <div className='checkbox_group'>
                  <input type='checkbox' className='my_checkbox' id='op15' />
                  <label htmlFor='op15' className='popup_check_label'>
                    정신건강
                  </label>
                </div>
                <div className='checkbox_group'>
                  <input type='checkbox' className='my_checkbox' id='op16' />
                  <label htmlFor='op16' className='popup_check_label'>
                    기타
                  </label>
                </div>
              </div>
            </div>
          </div>
          <div className='flex_row_between_center'>
            <div className='guide_text_wrap'>
              <div className='guide_icon'></div>
              <p>
                해당약품을 사용할 계통에 체크하면 학생 처치 시
                <br />
                자동등록되어 한번의 클릭으로 입력이 가능합니다.
              </p>
            </div>
            <TotalBtnPublish btnText='확인' className='color1 w-92px' />
          </div>
        </div>
      </ReusableModalPublish>

      <ReusableModalPublish
        isOpen={isModalOpen2}
        onClose={handleCloseModal2}
        width='410px'
      >
        <ModalHeader
          title={<button className='popup_header_back'>뒤로</button>}
          onClose={handleCloseModal2}
        />

        <div className='modal_body'>
          <div className='bg_wwrap h-275px'>
            <button className='color1 multiple_btn'>다중선택 완료</button>
            <div className='checkbox_sec_grid'>
              <div className='checkbox_group '>
                <input type='checkbox' className='my_checkbox' id='op1' />
                <label htmlFor='op1' className='popup_check_label'>
                  찰과상
                </label>
              </div>
              <div className='checkbox_group'>
                <input type='checkbox' className='my_checkbox' id='op2' />
                <label htmlFor='op2' className='popup_check_label'>
                  좌상
                </label>
              </div>
              <div className='checkbox_group'>
                <input type='checkbox' className='my_checkbox' id='op3' />
                <label htmlFor='op3' className='popup_check_label'>
                  자상
                </label>
              </div>
              <div className='checkbox_group'>
                <input type='checkbox' className='my_checkbox' id='op4' />
                <label htmlFor='op4' className='popup_check_label'>
                  동상
                </label>
              </div>
              <div className='checkbox_group'>
                <input type='checkbox' className='my_checkbox' id='op5' />
                <label htmlFor='op5' className='popup_check_label'>
                  열상
                </label>
              </div>
              <div className='checkbox_group'>
                <input type='checkbox' className='my_checkbox' id='op6' />
                <label htmlFor='op6' className='popup_check_label'>
                  화상
                </label>
              </div>
              <div className='checkbox_group'>
                <input type='checkbox' className='my_checkbox' id='op7' />
                <label htmlFor='op7' className='popup_check_label'>
                  절상
                </label>
              </div>
              <div className='checkbox_group'>
                <input type='checkbox' className='my_checkbox' id='op8' />
                <label htmlFor='op8' className='popup_check_label'>
                  절단상
                </label>
              </div>
            </div>
          </div>
        </div>
      </ReusableModalPublish>
      <DrugRegisterPublish />
    </>
  );
};

export default DrugModalPublish2;
