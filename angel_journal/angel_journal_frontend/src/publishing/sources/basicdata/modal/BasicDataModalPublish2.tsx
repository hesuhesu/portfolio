import React, { useState } from 'react';
import BasicDataPublish1 from '../BasicDataPublish1';
import ReusableModalPublish, {
  ModalHeader,
} from '../../../common/components/modal/ResuableModalPublish';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import SelectBoxPublish from '../../../common/components/selectbox/SelectBoxPublish';
import { Tab, Tabs } from 'react-bootstrap';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';

const BasicDataModalPublish2 = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [isModalOpen2, setIsModalOpen2] = useState(true);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);
  const handleOpenModal2 = () => setIsModalOpen2(true);
  const handleCloseModal2 = () => setIsModalOpen2(false);

  return (
    <>
      {/* 기본자료 - 학생/요보호자 등록 모달 */}
      {/* 일괄 등록 */}
      <ReusableModalPublish
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        width='740px'
      >
        <ModalHeader title='일괄 등록' onClose={handleCloseModal} />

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
            <span>일괄 등록</span>
            <Tabs
              defaultActiveKey='tab1'
              className='my_mini_tabs mb-20px max-254 b_16px'
            >
              <Tab eventKey='tab1' title='학년도별 업로드'>
                <div className='grade_input_grid_wrap'>
                  <div className='input_group'>
                    <span>1학년</span>
                    <div className='flex_row_center g-8px'>
                      <input type='text' className='my_input w-240px h-44px' />
                      <TotalBtnPublish
                        btnText='파일찾기'
                        className='color2 w-92px h-44px'
                      />
                    </div>
                  </div>
                  <div className='input_group'>
                    <span>2학년</span>
                    <div className='flex_row_center g-8px'>
                      <input type='text' className='my_input w-240px h-44px' />
                      <TotalBtnPublish
                        btnText='파일찾기'
                        className='color2 w-92px h-44px'
                      />
                    </div>
                  </div>
                  <div className='input_group'>
                    <span>3학년</span>
                    <div className='flex_row_center g-8px'>
                      <input type='text' className='my_input w-240px h-44px' />
                      <TotalBtnPublish
                        btnText='파일찾기'
                        className='color2 w-92px h-44px'
                      />
                    </div>
                  </div>
                  <div className='input_group'>
                    <span>4학년</span>
                    <div className='flex_row_center g-8px'>
                      <input type='text' className='my_input w-240px h-44px' />
                      <TotalBtnPublish
                        btnText='파일찾기'
                        className='color2 w-92px h-44px'
                      />
                    </div>
                  </div>
                  <div className='input_group'>
                    <span>5학년</span>
                    <div className='flex_row_center g-8px'>
                      <input type='text' className='my_input w-240px h-44px' />
                      <TotalBtnPublish
                        btnText='파일찾기'
                        className='color2 w-92px h-44px'
                      />
                    </div>
                  </div>
                  <div className='input_group'>
                    <span>6학년</span>
                    <div className='flex_row_center g-8px'>
                      <input type='text' className='my_input w-240px h-44px' />
                      <TotalBtnPublish
                        btnText='파일찾기'
                        className='color2 w-92px h-44px'
                      />
                    </div>
                  </div>
                </div>
              </Tab>
              <Tab eventKey='tab2' title='전체 업로드'></Tab>
            </Tabs>
          </div>
          <div className='flex_center'>
            <TotalBtnPublish
              btnText='파일 업로드'
              className='color1 w-110px h-46px'
            />
          </div>
        </div>
      </ReusableModalPublish>
      <BasicModalPublish
        modalText={
          '1학년 번호 데이터가 올바르지 않습니다.\n(1,2,4,6 번 행을 확인해주세요.)'
        }
        showOneBtn={false}
        showTwoBtns
        TwoBtnsText1='아니오'
        TwoBtnsText2='예'
      />

      {/* 요보호자 등록 */}
      <ReusableModalPublish
        isOpen={isModalOpen2}
        onClose={handleCloseModal2}
        width='544px'
      >
        <ModalHeader title='요보호자 등록' onClose={handleCloseModal2} />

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

      <BasicDataPublish1 />
    </>
  );
};

export default BasicDataModalPublish2;
