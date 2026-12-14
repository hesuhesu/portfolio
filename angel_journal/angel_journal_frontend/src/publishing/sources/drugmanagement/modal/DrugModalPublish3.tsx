import React, { useState } from 'react';
import DrugRegisterPublish from '../DrugRegisterPublish';
import ReusableModalPublish, {
  ModalHeader,
} from '../../../common/components/modal/ResuableModalPublish';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';

const DrugModalPublish3 = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <>
      {/* 의약품 상세 정보 보기 */}
      <ReusableModalPublish
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        width='1030px'
      >
        <ModalHeader
          title='의약품 등록 요청 상세보기'
          onClose={handleCloseModal}
        />

        <div className='modal_body'>
          <div className='flex_row g-15px'>
            <div className='input_group w-fit flex_col'>
              <span>약품명</span>
              <input type='text' className='my_input h-44px w-400px' />
            </div>
            <div className='input_group w-fit flex_col'>
              <span>제조사</span>
              <input type='text' className='my_input h-44px w-214px' />
            </div>
            <div className='input_group w-fit flex_col'>
              <span>포장단위(규격)</span>
              <input type='text' className='my_input h-44px w-155px' />
            </div>
          </div>
          <div className='flex_row'>
            <div className='input_group mb-0px'>
              <span>확인한 사이트 또는 약국명</span>
              <div className='flex_row_between g-8px'>
                <input
                  type='text'
                  className='my_input h-44px'
                  value={
                    'www.health.kr/searchIngredient/search.asp?sunb_nm=Calcium%20Carbonate&match_value=off&kpicAtcValueList=&req_page=1&searched=&listup=&inits=1'
                  }
                />
                <TotalBtnPublish
                  btnText='등록 요청'
                  className='color1 w-92px h-44px'
                />
              </div>
            </div>
          </div>
          <hr className='line' />
          <h3 className='title mb-20px f-18px'>
            의약품 등록 이력
            <div className='result_count'>
              <span className='point'>15</span>건
            </div>
          </h3>
          <div className='my_table_wrap popup_table'>
            <table className='my_table basic_table pd-0'>
              <colgroup>
                <col style={{ width: '60px' }} />
                <col style={{ width: '120px' }} />
                <col />
                <col style={{ width: '100px' }} />
                <col style={{ width: '100px' }} />
                <col style={{ width: '150px' }} />
                <col style={{ width: '80px' }} />
                <col />
              </colgroup>
              <thead>
                <tr>
                  <th>No.</th>
                  <th>제조사</th>
                  <th>정식 약품명</th>
                  <th>요청날짜</th>
                  <th>요청자</th>
                  <th>요청한 학교명</th>
                  <th>진행사항</th>
                  <th>비고</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>힐링샘</td>
                  <td>한신은교산엑스과립</td>
                  <td>2025.07.25</td>
                  <td>
                    <div className='flex_center m-auto'>
                      김천사
                      <a href='' target='_blank' className='link_icon'></a>
                    </div>
                  </td>
                  <td>힐링중학교</td>
                  <td className='t-red'>반려</td>
                  <td className='t-left pe-14px'>단종된 약품입니다.</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>힐링샘</td>
                  <td>한신은교산엑스과립</td>
                  <td>2025.07.25</td>
                  <td>
                    <div className='flex_center m-auto'>
                      김천사
                      <a href='' target='_blank' className='link_icon'></a>
                    </div>
                  </td>
                  <td>힐링중학교</td>
                  <td>등록완료</td>
                  <td className='t-left pe-14px'></td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>힐링샘</td>
                  <td>한신은교산엑스과립</td>
                  <td>2025.07.25</td>
                  <td>
                    <div className='flex_center m-auto'>
                      김천사
                      <a href='' target='_blank' className='link_icon'></a>
                    </div>
                  </td>
                  <td>힐링중학교</td>
                  <td className='t-green'>접수</td>
                  <td className='t-left pe-14px'></td>
                </tr>
                {[4, 5, 6, 7, 8, 9, 10, 11].map((item) => (
                  <tr>
                    <td>{item}</td>
                    <td>힐링샘</td>
                    <td>한신은교산엑스과립</td>
                    <td>2025.07.25</td>
                    <td>
                      <div className='flex_center m-auto'>
                        김천사
                        <a href='' target='_blank' className='link_icon'></a>
                      </div>
                    </td>
                    <td>힐링중학교</td>
                    <td className='t-blue'>확인중</td>
                    <td className='t-left pe-14px'></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </ReusableModalPublish>

      <BasicModalPublish
        modalText={'해당 약품을 등록 요청 하시겠습니까?'}
        showOneBtn={false}
        showTwoBtns
      />
      <DrugRegisterPublish />
    </>
  );
};

export default DrugModalPublish3;
