import React, { useState } from 'react';
import SettingPublish1 from '../SettingPublish1';
import ReusableModalPublish, {
  ModalHeader,
} from '../../../common/components/modal/ResuableModalPublish';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import { Tab, Tabs } from 'react-bootstrap';
import SelectBoxPublish from '../../../common/components/selectbox/SelectBoxPublish';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';
import PostEditorPublish from '../../../common/components/editor/PostEditorPublish';
import PostEditorTestPublish from '../../../common/components/editor/QuillEditor';
import QuillEditor from '../../../common/components/editor/QuillEditor';

const SettingSurveyModalPublish = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <>
      {/* 설문서식 관리 - 모달 */}
      <ReusableModalPublish
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        width='740px'
      >
        <ModalHeader title='설문 양식' onClose={handleCloseModal} />

        <div className='modal_body'>
          <Tabs
            defaultActiveKey='tab1'
            className='my_mini_tabs mb-20px max-228'
          >
            <Tab eventKey='tab1' title='질문'>
              <p className='mini_title mb-10px'>제목</p>
              <div className='text_editor_wrap mb-20px'>
                <QuillEditor placeholder='설문제목을 작성해주세요.' />
              </div>
              <p className='mini_title mb-10px'>질문</p>
              <div className='text_editor_wrap mb-20px'>
                <div className='flex_end set_q_header'>
                  <button className='photo_upload mr-15px'>
                    <img
                      alt='image icon'
                      src={`${import.meta.env.VITE_URL_PATH}/assets/icons/editor_photo_icon.svg`}
                      className=''
                    />
                  </button>
                  <SelectBoxPublish className='w-150px' />
                </div>
                <div className='editor_sec mb-20px'>
                  <QuillEditor placeholder='질문을 작성해주세요.' />
                </div>
                <div className='flex_col g-20px mb-20px'>
                  <div className='radio_group'>
                    <input
                      type='radio'
                      id='op1'
                      name='options'
                      value='option'
                    />
                    <label htmlFor='op1'>답변 옵션1</label>
                  </div>
                  <div className='radio_group'>
                    <input
                      type='radio'
                      id='op2'
                      name='options'
                      value='option'
                    />
                    <label htmlFor='op2'>답변 옵션2</label>
                  </div>
                </div>
                <TotalBtnPublish
                  btnText='+ 추가'
                  className='line w-65px h-34px f-15px'
                />
              </div>
              <div className='flex_end g-8px'>
                <TotalBtnPublish
                  btnText='링크 만들기'
                  className='line w-115px h-46px'
                />
                <TotalBtnPublish
                  btnText='저장'
                  className='color1 w-92px h-46px'
                />
              </div>
            </Tab>
            <Tab eventKey='tab2' title={`응답(${20})`}>
              <div className='flex_row_between mb-20px'>
                <button className='q_prev'>
                  <img
                    alt='prev icon'
                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/survey_result_qlist-before-icon.svg`}
                    className=''
                  />
                </button>
                <p className='survey_q_title'>
                  감기에 걸리면 어디가 불편하세요?
                </p>
                <button className='q_next'>
                  <img
                    alt='next icon'
                    src={`${import.meta.env.VITE_URL_PATH}/assets/icons/survey_result_qlist-after-icon.svg`}
                    className=''
                  />
                </button>
              </div>
              <p className='mini_title mb-12px'>응답</p>
              <div className='text_editor_wrap mb-20px'>
                <div className='flex_row_between'>
                  <b className='survey_result_title'>설문제목입니다.</b>
                  <SelectBoxPublish className='w-150px' />
                </div>
                <div className='flex_col g-20px'>
                  <div className='radio_group radio_result'>
                    <input
                      type='radio'
                      id='op1'
                      name='options'
                      value='option'
                    />
                    <label htmlFor='op1'>두통</label>
                  </div>
                  <div className='radio_group radio_result'>
                    <input
                      type='radio'
                      id='op2'
                      name='options'
                      value='option'
                    />
                    <label htmlFor='op2'>몸살, 오한, 발열</label>
                  </div>
                  <div className='radio_group radio_result'>
                    <input
                      type='radio'
                      id='op3'
                      name='options'
                      value='option'
                    />
                    <label htmlFor='op3'>근육통</label>
                  </div>
                  <div className='radio_group radio_result'>
                    <input
                      type='radio'
                      id='op4'
                      name='options'
                      value='option'
                    />
                    <label htmlFor='op4'>기침</label>
                  </div>
                  <div className='radio_group radio_result'>
                    <input
                      type='radio'
                      id='op5'
                      name='options'
                      value='option'
                    />
                    <label htmlFor='op5'>콧물</label>
                  </div>
                </div>
              </div>

              <p className='mini_title mb-12px'>결과</p>
              <div className='text_editor_wrap'>
                <ul className='survey_result_list'>
                  <li>
                    <b>7.4명 / 37%</b>두통
                  </li>
                  <li>
                    <b>2.5명 / 26%</b>몸살, 오한, 발열
                  </li>
                  <li>
                    <b>4.4명 / 22%</b>근육통
                  </li>
                  <li>
                    <b>2.2명 / 11%</b>기침
                  </li>
                  <li>
                    <b>0.8명 / 4%</b>콧물
                  </li>
                </ul>
              </div>
            </Tab>
          </Tabs>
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

      {/* 링크 만들기 */}
      <BasicModalPublish
        modalText={'링크를 만드시겠습니까?'}
        showOneBtn={false}
        showTwoBtns
      />

      <SettingPublish1 />
    </>
  );
};

export default SettingSurveyModalPublish;
