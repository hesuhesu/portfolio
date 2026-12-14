import React, { useState } from 'react';
import AdminQnAListPublish from '../AdminQnAListPublish';
import ReusableModalPublish, {
  ModalHeader,
} from '../../../common/components/modal/ResuableModalPublish';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';

const AdminQnAModalPublish = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [isModalOpen2, setIsModalOpen2] = useState(true);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);
  const handleOpenModal2 = () => setIsModalOpen2(true);
  const handleCloseModal2 = () => setIsModalOpen2(false);

  return (
    <>
      <ReusableModalPublish
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        width='520px'
      >
        <ModalHeader title='작성자 정보' onClose={handleCloseModal} />

        <div className='modal_body'>
          <div className='my_table_wrap mb-20px'>
            <table className='my_table basic_table col_table'>
              <colgroup>
                <col style={{ width: '140px' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th>작성자</th>
                  <td>문혜정 [bass70]</td>
                </tr>
                <tr>
                  <th>학교</th>
                  <td>금촌고등학교(경기 파주시)</td>
                </tr>
                <tr>
                  <th>회원 레벨</th>
                  <td>1</td>
                </tr>
                <tr>
                  <th>E-mail</th>
                  <td>letsgoaesoon@korea.kr</td>
                </tr>
                <tr>
                  <th>연락처</th>
                  <td>010-1234-5678</td>
                </tr>
                <tr>
                  <th>보건실 연락처</th>
                  <td>02-1234-5678</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className='mini_title mb-10px'>관리자 메모</p>
          <div className='textarea_wrap mb-20px'>
            <textarea
              className='my_textarea mh-123px'
              placeholder='메모를 입력해주세요.'
            ></textarea>
          </div>
          <div className='flex_row_between'>
            <TotalBtnPublish
              btnText='비밀번호 초기화'
              className='line w-140px h-46px'
            />
            <TotalBtnPublish
              btnText='저장'
              className='color1 color1_2 w-92px h-46px'
            />
          </div>
        </div>
      </ReusableModalPublish>

      <ReusableModalPublish
        isOpen={isModalOpen2}
        onClose={handleCloseModal2}
        width='340px'
      >
        <ModalHeader title='비밀번호 초기화' onClose={handleCloseModal2} />

        <div className='modal_body'>
          <p className='mini_title mb-10px'>변경할 비밀번호</p>
          <input
            type='text'
            className='my_input h-38px mb-20px'
            placeholder='변경할 비밀번호를 입력하세요.'
          />
          <div className='flex_end'>
            <TotalBtnPublish
              btnText='변경'
              className='color1 color1_2 w-92px h-46px'
            />
          </div>
        </div>
      </ReusableModalPublish>

      <AdminQnAListPublish />
    </>
  );
};

export default AdminQnAModalPublish;
