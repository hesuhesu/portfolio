import React, { useState } from 'react';
import DrugListPublish from '../DrugListPublish';
import ReusableModalPublish, {
  ModalHeader,
} from '../../../common/components/modal/ResuableModalPublish';
import SingleDatepicker from '../../../../common/components/datepicker/SingleDatepicker';
import SelectBoxPublish from '../../../common/components/selectbox/SelectBoxPublish';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';

const DrugModalPublish4 = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);
  const [isModalOpen2, setIsModalOpen2] = useState(true);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);
  const handleOpenModal2 = () => setIsModalOpen2(true);
  const handleCloseModal2 = () => setIsModalOpen2(false);

  return (
    <>
      {/* 의약품 사용내역 모달 */}
      <ReusableModalPublish
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        width='800px'
      >
        <ModalHeader title='의약품 사용내역' onClose={handleCloseModal} />

        <div className='modal_body'>
          <div className='input_group'>
            <span>기간</span>
            <div className='input_btn_group g-10px'>
              <SelectBoxPublish className='w-120px' />
              <SelectBoxPublish className='w-98px' />
              <SelectBoxPublish className='w-100px' />
              <div className='flex_row'>
                <div className='input_date_group'>
                  <span className='date_icon' />
                  <SingleDatepicker
                    className='my_input w-130px h-44px custom-input-form'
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
                    className='my_input w-130px h-44px custom-input-form'
                    placeholder='날짜 선택'
                    // value={form.watch('endDate')}
                    // onChange={(date) => form.setValue('endDate', date)}
                  />
                </div>
              </div>
              <button className='input_btn color2 me-5px'>검색</button>
            </div>
          </div>
          <h3 className='title mb-20px f-18px'>
            의약품 사용내역
            <div className='result_count'>
              <span className='point'>15</span>건
            </div>
          </h3>
          <div className='my_table_wrap popup_table2 mb-20px'>
            <table className='my_table basic_table pd-0'>
              <colgroup>
                <col style={{ width: '60px' }} />
                <col style={{ width: '100px' }} />
                <col style={{ width: '100px' }} />
                <col />
                <col style={{ width: '100px' }} />
                <col style={{ width: '100px' }} />
                <col style={{ width: '100px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>No.</th>
                  <th>사용일</th>
                  <th>약칭</th>
                  <th>정식 약품명</th>
                  <th>1회 사용량</th>
                  <th>단위</th>
                  <th>사용횟수</th>
                </tr>
              </thead>
              <tbody>
                <tr className='focus'>
                  <td>1</td>
                  <td>2025.07.20</td>
                  <td>은교산</td>
                  <td>한신은교산엑스과립</td>
                  <td>10</td>
                  <td>포</td>
                  <td>3</td>
                </tr>

                {[2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((item) => (
                  <tr>
                    <td>{item}</td>
                    <td>2025.07.20</td>
                    <td>은교산</td>
                    <td>한신은교산엑스과립</td>
                    <td>10</td>
                    <td>포</td>
                    <td>3</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th colSpan={6}>총합계</th>
                  <th>12</th>
                </tr>
              </tfoot>
            </table>
          </div>
          <div className='flex_end g-8px'>
            <TotalBtnPublish
              btnText='엑셀 다운로드'
              className='excel w-123px h-46px'
            />
            <TotalBtnPublish btnText='인쇄' className='line w-95px h-46px' />
          </div>
        </div>
      </ReusableModalPublish>

      {/* 의약품 상세 정보 보기 */}
      <ReusableModalPublish
        isOpen={isModalOpen2}
        onClose={handleCloseModal2}
        width='520px'
      >
        <ModalHeader
          title='의약품 상세 정보 보기'
          onClose={handleCloseModal2}
        />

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

      {/* 저장 */}
      <BasicModalPublish
        modalText={'저장하시겠습니까?'}
        showOneBtn={false}
        showTwoBtns
      />
      <BasicModalPublish modalText={'저장이 완료되었습니다.'} />
      <DrugListPublish />
    </>
  );
};

export default DrugModalPublish4;
