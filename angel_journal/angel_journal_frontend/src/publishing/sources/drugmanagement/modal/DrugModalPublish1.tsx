import React, { useState } from 'react';
import DrugRegisterPublish from '../DrugRegisterPublish';
import ReusableModalPublish, {
  ModalHeader,
} from '../../../common/components/modal/ResuableModalPublish';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';

const DrugModalPublish1 = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <>
      {/* 의약품 상세 정보 보기 */}
      <ReusableModalPublish
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        width='520px'
      >
        <ModalHeader title='의약품 상세 정보 보기' onClose={handleCloseModal} />

        <div className='modal_body'>
          <div className='my_table_wrap mb-20px'>
            <table className='my_table basic_table col_table'>
              <colgroup>
                <col style={{ width: '140px' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th>약품명</th>
                  <td>헥사메딘액 100ml</td>
                </tr>
                <tr>
                  <th>구분/형태</th>
                  <td>일반의 약품</td>
                </tr>
                <tr>
                  <th>용법/용량</th>
                  <td>
                    1회 15ml 1일 2회 - 약 1분동안 입안을 헹구어 내거나 가글한 후
                    뱉어내며, 양치한 이후에 사용한다. 사용 직후에 물이나 다른
                    구강 세정제로 헹구거나 이를 닦거나 음식을 섭취하는 것을
                    피한다.
                  </td>
                </tr>
                <tr>
                  <th>효능/효과</th>
                  <td>
                    보철(의치)에 의한 염증, 아구창 등의 구강내 칸디다감염증,
                    치은염, 인두염, 아프타성 구내염에 의한 염증 완화아 치근막
                    수술 후 살균소독
                  </td>
                </tr>
                <tr>
                  <th>보관방법</th>
                  <td>차광기밀용기, 실온 (1~30℃) 보관</td>
                </tr>
                <tr>
                  <th>포장단위</th>
                  <td>100ml, 200ml</td>
                </tr>
                <tr>
                  <th>제조사</th>
                  <td>부광약품</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className='flex_end'>
            <TotalBtnPublish
              btnText='약품정보 상세보기'
              className='color1 w-148px'
            />
          </div>
        </div>
      </ReusableModalPublish>

      <BasicModalPublish
        modalText={'해당 약품을 학교 등록 약품에\n추가하시겠습니까?'}
        showOneBtn={false}
        showTwoBtns
        TwoBtnsText1='아니오'
        TwoBtnsText2='예'
      />
      <BasicModalPublish
        modalText={'저장하시겠습니까?'}
        showOneBtn={false}
        showTwoBtns
      />
      <BasicModalPublish modalText={'저장이 완료되었습니다.'} />
      <DrugRegisterPublish />
    </>
  );
};

export default DrugModalPublish1;
