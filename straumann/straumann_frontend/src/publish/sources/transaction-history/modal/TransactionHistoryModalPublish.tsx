import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';
import CommonModalPublish from '../../../common/components/modal/CommonModalPublish';
import TransactionHistoryPublish3 from '../TransactionHistoryPublish3';

const TransactionHistoryModalPublish = () => {
  return (
    <>
      <BasicModalPublish
        className='alert_modal'
        modalTitle='확인'
        modalText='등록한 파일을 업로드 하시겠습니까?'
        showOneBtn={false}
        showTwoBtns
      />

      <CommonModalPublish
        title='엑셀 파일 업로드'
        className='m_md'
        children={
          <>
            <table className='my_table col_table mb-12px'>
              <colgroup>
                <col style={{ width: '140px' }} />
              </colgroup>
              <tbody>
                <tr>
                  <th>Balance 파일</th>
                  <td>
                    <div className='flex_row_center g-6px'>
                      <input
                        type='text'
                        className='my_input file'
                        placeholder='파일을 업로드 해주세요.'
                        readOnly
                      />
                      <TotalBtnPublish
                        btnText='첨부파일'
                        className='color2 file w-70px h-34px'
                      />
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>판매 파일</th>
                  <td>
                    <div className='flex_row_center g-6px'>
                      <input
                        type='text'
                        className='my_input file'
                        placeholder='파일을 업로드 해주세요.'
                        readOnly
                      />
                      <TotalBtnPublish
                        btnText='첨부파일'
                        className='color2 file w-70px h-34px'
                      />
                    </div>
                  </td>
                </tr>
                <tr>
                  <th>입금 파일</th>
                  <td>
                    <div className='flex_row_center g-6px'>
                      <input
                        type='text'
                        className='my_input file'
                        placeholder='파일을 업로드 해주세요.'
                        readOnly
                      />
                      <TotalBtnPublish
                        btnText='첨부파일'
                        className='color2 file w-70px h-34px'
                      />
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>

            <div className='guide_wrap'>
              <h5 className='guide_title'>확인</h5>
              <ul className='guide_list'>
                <li>SAP에서 다운받은 엑셀 파일을 업로드 할 수 있습니다.</li>
                <li>
                  업로드 한 파일은 거래 내역 조회 페이지와 계약 조회(관리)
                  페이지에 반영됩니다.
                </li>
              </ul>
            </div>
          </>
        }
        footer={
          <div className='flex_end'>
            <TotalBtnPublish btnText='파일 업로드' className='color1 upload' />
          </div>
        }
      />
      <TransactionHistoryPublish3 />
    </>
  );
};

export default TransactionHistoryModalPublish;
