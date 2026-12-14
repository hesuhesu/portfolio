import React, { useState } from 'react';
import MyInfoPublish2 from '../MyInfoPublish2';
import ReusableModalPublish, {
  ModalHeader,
} from '../../../common/components/modal/ResuableModalPublish';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';

const MyInfoModalPublish1 = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <>
      {/* 학교 검색 */}
      <ReusableModalPublish
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        width='740px'
      >
        <ModalHeader title='학교검색' onClose={handleCloseModal} />

        <div className='modal_body'>
          <div className='input_row_wrap'>
            <span>학교명</span>
            <div className='input_btn_group'>
              <input
                type='text'
                className='my_input'
                placeholder='학교명을 검색해주세요.'
              />
              <button className='input_btn color2'>검색</button>
            </div>
          </div>
          <div className='my_table_wrap popup_table mb-25px'>
            <table className='my_table basic_table'>
              <colgroup>
                <col style={{ width: '35.14%' }} />
                <col style={{ width: '64.86%' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>학교명</th>
                  <th>주소</th>
                </tr>
              </thead>
              <tbody>
                {[0, 1, 2, 3, 4, 5, 6].map((item) => (
                  <tr>
                    <td>0000 초등학교</td>
                    <td className='t-left pe-14px'>
                      서울특별시 강남구 테헤란로 123, 5층 (역삼동)
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className='flex_end'>
            <TotalBtnPublish btnText='선택' className='color1 w-92px h-44px' />
          </div>
        </div>
      </ReusableModalPublish>

      <BasicModalPublish
        modalText={'학교를 변경하시겠습니까?'}
        showOneBtn={false}
        showTwoBtns
      />
      <BasicModalPublish
        modalText={'00학교에서 지금 선택하신\n00학교로 근무교를 변경합니다.'}
        showOneBtn={false}
        showTwoBtns
        TwoBtnsText1='아니오'
        TwoBtnsText2='예'
      />

      {/* 순회학교의 경우 이미 등록된 4개 학교 중 하나일 경우 */}
      <BasicModalPublish modalText={'이미 등록되어 있습니다.'} />

      {/* 저장 */}
      <BasicModalPublish modalText={'수정이 완료되었습니다.'} />

      {/* 학교대기 */}
      <BasicModalPublish
        modalText={
          '선생님(정) 권한을 가지고 있습니다.\n해당 권한을 양도하신 후\n다시 시도해주세요.'
        }
      />

      <MyInfoPublish2 />
    </>
  );
};

export default MyInfoModalPublish1;
