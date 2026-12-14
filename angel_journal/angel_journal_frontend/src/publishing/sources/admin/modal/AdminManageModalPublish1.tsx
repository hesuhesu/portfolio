import React, { useState } from 'react';
import AdminManagePublish1 from '../AdminManagePublish1';
import ReusableModalPublish, {
  ModalHeader,
} from '../../../common/components/modal/ResuableModalPublish';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';

const AdminManageModalPublish1 = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [isModalOpen2, setIsModalOpen2] = useState(true);
  const [isModalOpen3, setIsModalOpen3] = useState(true);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);
  const handleOpenModal2 = () => setIsModalOpen2(true);
  const handleCloseModal2 = () => setIsModalOpen2(false);
  const handleOpenModal3 = () => setIsModalOpen3(true);
  const handleCloseModal3 = () => setIsModalOpen3(false);

  return (
    <>
      {/* 관리자페이지 - 관리 - 회원정보 관리 - 모달 */}
      {/* 수정 */}
      <ReusableModalPublish
        isOpen={isModalOpen3}
        onClose={handleCloseModal3}
        width='520px'
      >
        <ModalHeader title='회원정보' onClose={handleCloseModal3} />

        <div className='modal_body'>
          <div className='input_group'>
            <span>학교명</span>
            <input
              type='text'
              className='my_input'
              value={'금촌고등학교(경기 파주시)'}
            />
          </div>
          <div className='input_group'>
            <span>사업자번호</span>
            <input type='text' className='my_input' />
          </div>
          <div className='input_group'>
            <span>비밀번호</span>
            <input
              type='password'
              className='my_input'
              placeholder='변경하는 경우에만 입력하세요.'
            />
          </div>
          <div className='input_group'>
            <span>이메일</span>
            <input type='text' className='my_input' />
          </div>
          <div className='input_group'>
            <span>권한</span>
            <div className='radio_wrap'>
              <div className='radio_group'>
                <input type='radio' id='op1' name='options1' />
                <label htmlFor='op1'>선생님(부)</label>
              </div>

              <div className='radio_group'>
                <input type='radio' id='op2' name='options1' />
                <label htmlFor='op2'>선생님(정)</label>
              </div>
            </div>
          </div>
          <div className='input_group'>
            <span>메모</span>
            <div className='textarea_wrap'>
              <textarea
                placeholder='메모를 입력해주세요.'
                className='my_textarea mh-123px'
              />
            </div>
          </div>
          <div className='flex_end g-10px'>
            <TotalBtnPublish btnText='취소' className='line w-92px h-46px' />
            <TotalBtnPublish
              btnText='저장'
              className='color1 color1_2 w-92px h-46px'
            />
          </div>
        </div>
      </ReusableModalPublish>

      {/* 수정 */}
      <ReusableModalPublish
        isOpen={isModalOpen2}
        onClose={handleCloseModal2}
        width='435px'
      >
        <ModalHeader title='접속 일시' onClose={handleCloseModal2} />

        <div className='modal_body'>
          <div className='modal_card_contents_wrap2 pd_14_15 mb-12px'>
            <span className='card_title'>아이디</span>
            <span className='point'>abcde123</span>
          </div>
          <div className='flex_end mb-12px'>* 지난 1년 기준</div>
          <div className='my_table_wrap mb-20px admin_table_wrap2'>
            <table className='my_table basic_table'>
              <colgroup>
                <col style={{ width: '140px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>접속일시</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 15 }, (_, i) => (
                  <tr>
                    <td>
                      <b>2025.07.14</b> 10:11
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </ReusableModalPublish>

      {/* 천사일지 사용 해제 */}
      <ReusableModalPublish
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        width='520px'
      >
        <ModalHeader
          title='천사일지 사용 해제 회원'
          onClose={handleCloseModal}
        />

        <div className='modal_body'>
          <div className='my_table_wrap mb-20px'>
            <table className='my_table basic_table col_table'>
              <colgroup>
                <col style={{ width: '140px' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th>아이디</th>
                  <td>abcde123</td>
                </tr>
                <tr>
                  <th>학교명</th>
                  <td>힐링초등학교</td>
                </tr>
                <tr>
                  <th>가입일자</th>
                  <td>2025.07.24</td>
                </tr>
                <tr>
                  <th>해제신청일시</th>
                  <td>
                    <b>2025.07.29</b> 10:11
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className='flex_end'>
            <TotalBtnPublish btnText='복구' className='color1 w-92px h-46px' />
          </div>
        </div>
      </ReusableModalPublish>
      <BasicModalPublish
        modalText={'사용 해제 회원을 복구 하시겠습니까?'}
        showOneBtn={false}
        showTwoBtns
      />

      <AdminManagePublish1 />
    </>
  );
};

export default AdminManageModalPublish1;
