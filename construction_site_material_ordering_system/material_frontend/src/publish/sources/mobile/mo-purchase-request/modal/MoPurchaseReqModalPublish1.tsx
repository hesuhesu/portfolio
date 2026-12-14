import ModalBtnPublish from '../../../../common/components/button/ModalBtnPublish';
import TotalBtnPublish from '../../../../common/components/button/TotalBtnPublish';
import CommonModalPublish from '../../../../common/components/modal/CommonModalPublish';
import CustomSelectPublish from '../../../../common/components/selectbox/CustomSelectPublish';
import MoPurchaseRequestPublish from '../MoPurchaseRequestPublish';

const MoPurchaseReqModalPublish1 = () => {
  return (
    <>
      {/* mo-3.구매요청-자재 요청 상세1 */}
      <CommonModalPublish
        title='구매요청 상세'
        modalClass='m_sm'
        children={
          <>
            <div className='table_wrap mb-14px'>
              <table className='my_table col_table modal_table'>
                <tbody>
                  <tr>
                    <td>
                      <div className='input_group text disabled'>
                        <span className='left'>요청일자</span>
                        <input
                          type='text'
                          className='my_input pr-12px'
                          disabled
                        />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className='input_group text disabled'>
                        <span className='left'>최근이력</span>
                        <input
                          type='text'
                          className='my_input pr-12px'
                          disabled
                        />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <input type='text' className='my_input' disabled />
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className='my_textarea_wrap'>
                        <textarea
                          className='my_textarea'
                          style={{ minHeight: '88px' }}
                        ></textarea>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className='input_group text'>
                        <input type='text' className='my_input text2' />
                        <span className='right'>단위</span>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className='input_group text disabled'>
                        <span className='left'>합계금액</span>
                        <input
                          type='text'
                          className='my_input pr-12px t-right'
                          value={'540,000'}
                          disabled
                        />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <TotalBtnPublish
                        btnText='품목 변경'
                        className='color1 w-100 h-42px'
                      />
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <CustomSelectPublish
                        options={[
                          { value: 'option1', label: '거래처A, 거래처B' },
                        ]}
                        // onSelect={handleSelect}
                        defaultValue='option1'
                        className=''
                        disabled
                      />
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className='my_textarea_wrap'>
                        <textarea
                          className='my_textarea'
                          style={{ minHeight: '88px' }}
                          placeholder='입력해주세요.'
                        ></textarea>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className='flex_row_between_center g-8px mb-16px'>
              <ModalBtnPublish btnText='상태변경' className='color1' />
              <ModalBtnPublish btnText='수정' className='grey1' />
            </div>

            <h3 className='title mb-2px'>
              요청상태 변경 이력
              <span className='point'>12</span>건
            </h3>
            <ul className='my_list_wrap uld'>
              <li>
                <div className='li_top_contents mb-8px'>
                  <p className='flex_row_center'>
                    <span>2025.08.25</span>
                    <span>관리자A</span>
                    <span className='m-0 status a'>요청</span>
                  </p>
                </div>
                <div className='li_bottom_contents'>
                  <p className='flex_row_center'>
                    <span className='date t-777'>품목 수정 재요청</span>
                  </p>
                </div>
              </li>
              {Array.from({ length: 16 }, (_, i) => (
                <li>
                  <div className='li_top_contents mb-8px'>
                    <p className='flex_row_center'>
                      <span>2025.08.25</span>
                      <span>관리자A</span>
                      <span className='m-0 status c'>지급완료</span>
                    </p>
                  </div>
                  <div className='li_bottom_contents'>
                    <p className='flex_row_center'>
                      <span className='date t-777'>확인완료</span>
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </>
        }
      />
      <MoPurchaseRequestPublish />
    </>
  );
};

export default MoPurchaseReqModalPublish1;
