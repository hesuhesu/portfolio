import React, { useState } from 'react';
import MyInfoPublish2 from '../MyInfoPublish2';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import ReusableModalPublish, {
  ModalHeader,
} from '../../../common/components/modal/ResuableModalPublish';
import { Tab, Tabs } from 'react-bootstrap';
import RangeDatepicker from '../../../../common/components/datepicker/RangeDatepicker';
import SingleDatepicker from '../../../../common/components/datepicker/SingleDatepicker';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';

const MyInfoModalPublish2 = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [isModalOpen2, setIsModalOpen2] = useState(true);
  const [isModalOpen3, setIsModalOpen3] = useState(true);
  const [isModalOpen4, setIsModalOpen4] = useState(true);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);
  const handleOpenModal2 = () => setIsModalOpen2(true);
  const handleCloseModal2 = () => setIsModalOpen2(false);
  const handleOpenModal3 = () => setIsModalOpen3(true);
  const handleCloseModal3 = () => setIsModalOpen3(false);
  const handleOpenModal4 = () => setIsModalOpen4(true);
  const handleCloseModal4 = () => setIsModalOpen4(false);

  return (
    <>
      {/* 서명 등록 */}
      <ReusableModalPublish
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        width='640px'
      >
        <ModalHeader title='서명 등록' onClose={handleCloseModal} />

        <div className='modal_body'>
          <Tabs defaultActiveKey='tab1' className='my_mini_tabs'>
            <Tab eventKey='tab1' title='직접 서명'>
              <div className='sign_sec'></div>
            </Tab>
            <Tab eventKey='tab2' title='서명 업로드'>
              <div className='sign_sec sign_upload'>
                <span>클릭하여 이미지 파일을 업로드해주세요.</span>
              </div>
            </Tab>
          </Tabs>
          <div className='flex_row g-10px'>
            <TotalBtnPublish btnText='취소' className='line h-46px' />
            <TotalBtnPublish btnText='확인' className='color1 h-46px' />
          </div>
        </div>
      </ReusableModalPublish>

      <ReusableModalPublish
        isOpen={isModalOpen2}
        onClose={handleCloseModal2}
        width='640px'
      >
        <ModalHeader title='서명 등록' onClose={handleCloseModal2} />

        <div className='modal_body'>
          <Tabs defaultActiveKey='tab1' className='my_mini_tabs'>
            <Tab eventKey='tab1' title='직접 서명'>
              <div className='sign_sec'></div>
            </Tab>
            <Tab eventKey='tab2' title='서명 업로드'>
              <div className='sign_sec sign_upload_on'>
                <button className='sign_edit_btn color1'></button>
                <div className='sign_img_wrap'>
                  <img
                    alt='sign img'
                    src={`${import.meta.env.VITE_URL_PATH}/assets/images/sign_img1.png`}
                    className='sign_img'
                  />
                </div>
              </div>
            </Tab>
          </Tabs>
          <div className='flex_row g-10px'>
            <TotalBtnPublish btnText='취소' className='line h-46px' />
            <TotalBtnPublish btnText='확인' className='color1 h-46px' />
          </div>
        </div>
      </ReusableModalPublish>

      {/* 로그인 기록 보기 */}
      <ReusableModalPublish
        isOpen={isModalOpen3}
        onClose={handleCloseModal3}
        width='720px'
      >
        <ModalHeader title='로그인 기록' onClose={handleCloseModal3} />

        <div className='modal_body'>
          <div className='input_row_wrap'>
            <span>조회기간</span>
            <div className='input_btn_group g-5px'>
              <div className='flex_row'>
                <div className='input_date_group'>
                  <span className='date_icon' />
                  <SingleDatepicker
                    className='my_input w-150px h-44px custom-input-form'
                    placeholder='날짜 선택'
                    // value={form.watch('startDate')}
                    // onChange={(date) => form.setValue('startDate', date)}
                  />
                </div>
              </div>
              <span className=''>-</span>
              <div className='flex_row'>
                <div className='input_date_group'>
                  <span className='date_icon' />
                  <SingleDatepicker
                    className='my_input w-150px h-44px custom-input-form'
                    placeholder='날짜 선택'
                    // value={form.watch('endDate')}
                    // onChange={(date) => form.setValue('endDate', date)}
                  />
                </div>
              </div>
              <button className='input_btn color2 me-5px'>검색</button>
            </div>
          </div>
          <div className='my_table_wrap myinfo_table mb-25px'>
            <table className='my_table basic_table'>
              <colgroup>
                <col style={{ width: '60px' }} />
                <col style={{ width: '150px' }} />
                <col style={{ width: '70px' }} />
                <col style={{ width: '200px' }} />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th>No.</th>
                  <th>IP</th>
                  <th>지역</th>
                  <th>일시</th>
                  <th>접속 브라우저</th>
                </tr>
              </thead>
              <tbody>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((item) => (
                  <tr>
                    <td>{item + 1}</td>
                    <td>123.456.123.456</td>
                    <td>서울</td>
                    <td>
                      <b>2025.09.01</b> 13:01
                    </td>
                    <td>Google Chrome</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </ReusableModalPublish>

      {/* 천사일지 사용해지 */}
      <BasicModalPublish
        modalText={'천사일지 사용해지를 하시겠습니까?'}
        showOneBtn={false}
        showTwoBtns
      />

      <ReusableModalPublish
        isOpen={isModalOpen4}
        onClose={handleCloseModal4}
        width='520px'
      >
        <ModalHeader
          title='선생님의 피드백을 듣고 싶습니다.'
          onClose={handleCloseModal4}
        />

        <div className='modal_body'>
          <div className='guide_text_wrap mb-20px'>
            <div className='guide_icon'></div>
            <p>
              잠시 시간을 내어 선생님께서
              <br />
              천사일지 사용을 해제하시는 이유를 알려주시면 감사하겠습니다.
            </p>
          </div>
          <div className='radio_wrap mb-20px'>
            <div className='radio_group'>
              <input type='radio' id='op1' name='options' value='option1' />
              <label htmlFor='op1'>학교변경</label>
            </div>
            <div className='radio_group'>
              <input type='radio' id='op2' name='options' value='option2' />
              <label htmlFor='op2'>휴직</label>
            </div>
            <div className='radio_group'>
              <input type='radio' id='op3' name='options' value='option3' />
              <label htmlFor='op3'>시스템이 불편해서</label>
            </div>
            <div className='radio_group'>
              <input type='radio' id='op4' name='options' value='option4' />
              <label htmlFor='op4'>퇴직</label>
            </div>
          </div>
          <div className='radio_group mb-15px'>
            <input type='radio' id='op5' name='options' value='option5' />
            <label htmlFor='op5'>기타</label>
          </div>
          <div className='textarea_wrap mb-20px'>
            <textarea
              placeholder='선생님의 소중한 의견을 적극 반영하여 더 나은 천사일지가 되도록&#10;노력하겠습니다.'
              className='my_textarea mh-123px'
            />
          </div>
          <div className='flex_end g-10px'>
            <TotalBtnPublish btnText='취소' className='line w-92px h-46px' />
            <TotalBtnPublish btnText='확인' className='color1 w-92px h-46px' />
          </div>
        </div>
      </ReusableModalPublish>
      <MyInfoPublish2 />
    </>
  );
};

export default MyInfoModalPublish2;
