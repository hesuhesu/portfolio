import ModalBtnPublish from '../../../../common/components/button/ModalBtnPublish';
import CommonModalPublish from '../../../../common/components/modal/CommonModalPublish';
import CustomSelectPublish from '../../../../common/components/selectbox/CustomSelectPublish';
import MoMaterialRequestPublish from '../MoMaterialRequestPublish';

const MoMaterialReqModalPublish3 = () => {
  return (
    <>
      {/* mo-3.자재요청-품목변경 */}
      <CommonModalPublish
        title='품목변경'
        modalClass='m_sm'
        children={
          <>
            <div className='table_wrap mb-14px'>
              <table className='my_table col_table modal_table'>
                <tbody>
                  <tr>
                    <td>
                      <CustomSelectPublish
                        options={[{ value: 'option1', label: '구분' }]}
                        // onSelect={handleSelect}
                        defaultValue='option1'
                        className=''
                      />
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <CustomSelectPublish
                        options={[
                          { value: 'option1', label: 'STS, SUS, 304, SCH 10S' },
                        ]}
                        // onSelect={handleSelect}
                        defaultValue='option1'
                        className=''
                      />
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <CustomSelectPublish
                        options={[{ value: 'option1', label: '80A' }]}
                        // onSelect={handleSelect}
                        defaultValue='option1'
                        className=''
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className='title mb-2px'>상세정보</h3>
            <ul className='my_list_wrap uld mb-14px'>
              <li>
                <div className='detail_wrap'>
                  <p>품명</p>
                  <span>스테인레스배관</span>
                </div>
              </li>
              <li>
                <div className='detail_wrap'>
                  <p>재질, 규격</p>
                  <span>STS 304TP,ERW,BE,SCH10S</span>
                </div>
              </li>
              <li>
                <div className='detail_wrap'>
                  <p>스펙1</p>
                  <span>내용내용내용내용내용</span>
                </div>
              </li>
              <li>
                <div className='detail_wrap'>
                  <p>스펙2</p>
                  <span>내용내용내용내용내용</span>
                </div>
              </li>
              <li>
                <div className='detail_wrap'>
                  <p>스펙3</p>
                  <span>내용내용내용내용내용</span>
                </div>
              </li>
              <li>
                <div className='detail_wrap'>
                  <div className='flex_row_center g-23px mb-10px'>
                    <p className='w-42px'>사이즈</p>
                    <span>80A</span>
                  </div>
                  <div className='flex_row_center g-23px mb-10px'>
                    <p className='w-42px'>단위</p>
                    <span>EA</span>
                  </div>
                  <div className='flex_row_center g-23px mb-10px'>
                    <p className='w-42px'>단가</p>
                    <span>540,000</span>
                  </div>
                  <div className='flex_row_center g-23px'>
                    <p className='w-42px'>거래처</p>
                    <span>거래처A, 거래처B</span>
                  </div>
                </div>
              </li>
            </ul>
          </>
        }
        footer={<ModalBtnPublish btnText='변경완료' className='color1' />}
      />

      <MoMaterialRequestPublish />
    </>
  );
};

export default MoMaterialReqModalPublish3;
