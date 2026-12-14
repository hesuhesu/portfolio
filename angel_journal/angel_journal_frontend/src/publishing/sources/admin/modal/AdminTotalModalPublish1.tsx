import React, { useState } from 'react';
import AdminUsagePublish5 from '../AdminTotalPublish2';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import ReusableModalPublish, {
  ModalHeader,
} from '../../../common/components/modal/ResuableModalPublish';

const AdminTotalModalPublish1 = () => {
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
      {/* 관리자 페이지 - 이용현황 - 기간별 병명 누적 집계 - 모달 */}
      {/* 1개 계통 Top10 */}
      <ReusableModalPublish
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        width='520px'
      >
        <ModalHeader title='계통 Top 10' onClose={handleCloseModal} />

        <div className='modal_body'>
          <div className='my_table_wrap mb-20px'>
            <table className='my_table basic_table'>
              <colgroup>
                <col style={{ width: '169px' }} />
                <col style={{ width: '155px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>구분</th>
                  <th colSpan={2}>호흡기계(40,000)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>기침</td>
                  <td className='t-right pd-14px'>30,000</td>
                  <td className='t-right pd-14px'>75%</td>
                </tr>
                <tr>
                  <td>발열</td>
                  <td className='t-right pd-14px'>4,000</td>
                  <td className='t-right pd-14px'>10%</td>
                </tr>
                {Array.from({ length: 8 }, (_, i) => (
                  <tr>
                    <td>인후통</td>
                    <td className='t-right pd-14px'>1,000</td>
                    <td className='t-right pd-14px'>4%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className='flex_row_between'>
            <div className='guide_text_wrap'>
              <div className='guide_icon' />
              <p>
                1개 계통의 Top10
                <br />
                예) 호흡기계 Top10
              </p>
            </div>

            <div className='flex_row g-8px'>
              <TotalBtnPublish
                btnText='엑셀 다운로드'
                className='excel w-123px h-46px'
              />
              <TotalBtnPublish btnText='인쇄' className='line w-92px h-46px' />
            </div>
          </div>
        </div>
      </ReusableModalPublish>

      {/* 1개 계통의 1개 학교급 Top10 */}
      <ReusableModalPublish
        isOpen={isModalOpen2}
        onClose={handleCloseModal2}
        width='520px'
      >
        <ModalHeader title='학교급 Top 10' onClose={handleCloseModal2} />

        <div className='modal_body'>
          <div className='my_table_wrap mb-20px'>
            <table className='my_table basic_table'>
              <colgroup>
                <col style={{ width: '169px' }} />
                <col style={{ width: '155px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>구분</th>
                  <th colSpan={2}>호흡기계(40,000)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>기침</td>
                  <td className='t-right pd-14px'>30,000</td>
                  <td className='t-right pd-14px'>75%</td>
                </tr>
                <tr>
                  <td>발열</td>
                  <td className='t-right pd-14px'>4,000</td>
                  <td className='t-right pd-14px'>10%</td>
                </tr>
                {Array.from({ length: 8 }, (_, i) => (
                  <tr>
                    <td>인후통</td>
                    <td className='t-right pd-14px'>1,000</td>
                    <td className='t-right pd-14px'>4%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className='flex_row_between'>
            <div className='guide_text_wrap'>
              <div className='guide_icon' />
              <p>
                1개 계통의 1개 학교급 Top10
                <br />
                예) 유치원&호흡기계 73.8% Top10
              </p>
            </div>

            <div className='flex_row g-8px'>
              <TotalBtnPublish
                btnText='엑셀 다운로드'
                className='excel w-123px h-46px'
              />
              <TotalBtnPublish btnText='인쇄' className='line w-92px h-46px' />
            </div>
          </div>
        </div>
      </ReusableModalPublish>

      {/* 1개 계통의 1개 지역 Top10 */}
      <ReusableModalPublish
        isOpen={isModalOpen3}
        onClose={handleCloseModal3}
        width='520px'
      >
        <ModalHeader title='지역 Top 10' onClose={handleCloseModal3} />

        <div className='modal_body'>
          <div className='my_table_wrap mb-20px'>
            <table className='my_table basic_table'>
              <colgroup>
                <col style={{ width: '169px' }} />
                <col style={{ width: '155px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>구분</th>
                  <th colSpan={2}>호흡기계(40,000)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>기침</td>
                  <td className='t-right pd-14px'>30,000</td>
                  <td className='t-right pd-14px'>75%</td>
                </tr>
                <tr>
                  <td>발열</td>
                  <td className='t-right pd-14px'>4,000</td>
                  <td className='t-right pd-14px'>10%</td>
                </tr>
                {Array.from({ length: 8 }, (_, i) => (
                  <tr>
                    <td>인후통</td>
                    <td className='t-right pd-14px'>1,000</td>
                    <td className='t-right pd-14px'>4%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className='flex_row_between'>
            <div className='guide_text_wrap'>
              <div className='guide_icon' />
              <p>
                1개 계통의 1개 지역 Top10
                <br />
                예) 서울&호흡기계 20.0% Top10
              </p>
            </div>

            <div className='flex_row g-8px'>
              <TotalBtnPublish
                btnText='엑셀 다운로드'
                className='excel w-123px h-46px'
              />
              <TotalBtnPublish btnText='인쇄' className='line w-92px h-46px' />
            </div>
          </div>
        </div>
      </ReusableModalPublish>

      <AdminUsagePublish5 />
    </>
  );
};

export default AdminTotalModalPublish1;
