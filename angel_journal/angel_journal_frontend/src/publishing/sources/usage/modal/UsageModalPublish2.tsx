import React, { useState } from 'react';
import UsagePublish6 from '../UsagePublish6';
import ReusableModalPublish, {
  ModalHeader,
} from '../../../common/components/modal/ResuableModalPublish';

const UsageModalPublish2 = () => {
  const [isModalOpen, setIsModalOpen] = useState(true);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <>
      {/* 이용현황 - 학생 건강상담 이용현황 - 모달 */}
      <ReusableModalPublish
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        width='900px'
      >
        <ModalHeader
          // title='건강관리 및 상담카드 상세보기'
          title={
            <>
              건강관리 및 상담카드 상세보기
              <div className='modal_num'>
                <span>NO:</span>
              </div>
            </>
          }
          onClose={handleCloseModal}
        />

        <div className='modal_body'>
          <div className='my_table_wrap'>
            <table className='my_table basic_table col_table2 pd-0 f-222'>
              <colgroup>
                <col style={{ width: '140px' }} />
                <col style={{ width: '150px' }} />
                <col style={{ width: '140px' }} />
                <col />
                <col style={{ width: '140px' }} />
                <col style={{ width: '100px' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th>학생명</th>
                  <td></td>
                  <th>학년반</th>
                  <td></td>
                  <th>번호</th>
                  <td></td>
                </tr>
                <tr>
                  <th>성별</th>
                  <td></td>
                  <th>비고</th>
                  <td colSpan={3}></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className='my_table_wrap'>
            <table className='my_table basic_table col_table2 no_line pd-0 f-222 mb-10px'>
              <colgroup>
                <col style={{ width: '140px' }} />
                <col style={{ width: '150px' }} />
                <col style={{ width: '190px' }} />
                <col style={{ width: '140px' }} />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th rowSpan={2}>보호자</th>
                  <th>성명</th>
                  <td></td>
                  <th>연락처</th>
                  <td></td>
                </tr>
                <tr>
                  <th>성명</th>
                  <td></td>
                  <th>연락처</th>
                  <td></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className='my_table_wrap'>
            <table className='my_table basic_table col_table2 pd-0 f-222 mb-10px'>
              <colgroup>
                <col style={{ width: '140px' }} />
                <col style={{ width: '140px' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th>병명</th>
                  <td colSpan={2}></td>
                </tr>
                <tr>
                  <th>병력</th>
                  <td colSpan={2}></td>
                </tr>
                <tr className='line'>
                  <th rowSpan={2}>치료상태</th>
                  <th>진료 의료기관</th>
                  <td className='pe-14px'>
                    <div className='checkbox_group'>
                      <input type='checkbox' className='my_checkbox' id='op1' />
                      <label htmlFor='op1' className='login_label'>
                        병원명 :
                      </label>
                    </div>
                    <div className='checkbox_group mt-8px'>
                      <input type='checkbox' className='my_checkbox' id='op2' />
                      <label htmlFor='op2' className='login_label'>
                        해당과 :
                      </label>
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>치료내용</th>
                  <td className='pe-14px'></td>
                </tr>
                <tr className='line'>
                  <th>현재건강상태</th>
                  <td colSpan={2}></td>
                </tr>
                <tr>
                  <th>주의사항</th>
                  <td colSpan={2}></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className='my_table_wrap'>
            <table className='my_table basic_table pd-0 f-222'>
              <colgroup>
                <col style={{ width: '23.26%' }} />
                <col style={{ width: '59.30%' }} />
                <col style={{ width: '17.44%' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>날짜</th>
                  <th>건강 상담 내용 및 지도사항</th>
                  <th>비고</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                <tr>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                <tr>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                <tr>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
                <tr>
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </ReusableModalPublish>
      <UsagePublish6 />
    </>
  );
};

export default UsageModalPublish2;
