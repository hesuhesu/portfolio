import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import BasicModalPublish from '../../../common/components/modal/BasicModalPublish';
import CommonModalPublish from '../../../common/components/modal/CommonModalPublish';
import CustomSelectPublish from '../../../common/components/selectbox/CustomSelectPublish';
import MaterialRegisterPublish from '../MaterialRegisterPublish';

const MaterialRegisterModalPublish = () => {
  return (
    <>
      {/* 자재등록 자재DATA 상세 정보 모달 */}
      <CommonModalPublish
        title='자재 DATA'
        modalClass='m_md'
        children={
          <>
            <div className='table_wrap'>
              <table className='my_table col_table modal_table'>
                <colgroup>
                  <col style={{ width: '100px' }} />
                  <col style={{ width: '200px' }} />
                  <col style={{ width: '100px' }} />
                  <col style={{ width: '' }} />
                </colgroup>
                <tbody>
                  <tr>
                    <th>자재구분</th>
                    <td>
                      <CustomSelectPublish
                        options={[{ value: 'option1', label: '주자재' }]}
                        // onSelect={handleSelect}
                        defaultValue='option1'
                        className=''
                      />
                    </td>
                    <th>지급구분</th>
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
                    <th>카테고리1</th>
                    <td colSpan={3}>
                      <input type='text' className='my_input' />
                    </td>
                  </tr>
                  <tr>
                    <th>카테고리2</th>
                    <td colSpan={3}>
                      <input type='text' className='my_input' />
                    </td>
                  </tr>
                  <tr>
                    <th>카테고리3</th>
                    <td colSpan={3}>
                      <input type='text' className='my_input' />
                    </td>
                  </tr>
                  <tr>
                    <th>품명</th>
                    <td colSpan={3}>
                      <input type='text' className='my_input' />
                    </td>
                  </tr>
                  <tr>
                    <th>재질,규격</th>
                    <td colSpan={3}>
                      <input type='text' className='my_input' />
                    </td>
                  </tr>
                  <tr>
                    <th>스펙1</th>
                    <td colSpan={3}>
                      <input type='text' className='my_input' />
                    </td>
                  </tr>
                  <tr>
                    <th>스펙2</th>
                    <td colSpan={3}>
                      <input type='text' className='my_input' />
                    </td>
                  </tr>
                  <tr>
                    <th>스펙3</th>
                    <td colSpan={3}>
                      <input type='text' className='my_input' />
                    </td>
                  </tr>
                  <tr>
                    <th>사이즈</th>
                    <td>
                      <input type='text' className='my_input' />
                    </td>
                    <th>단위</th>
                    <td>
                      <input type='text' className='my_input' />
                    </td>
                  </tr>
                  <tr>
                    <th>단가</th>
                    <td>
                      <input type='text' className='my_input t-right' />
                    </td>
                    <th></th>
                    <td></td>
                  </tr>
                  <tr>
                    <th>초기수량</th>
                    <td>
                      <input type='text' className='my_input' />
                    </td>
                    <th>지급 수량</th>
                    <td>
                      <input
                        type='text'
                        className='my_input t-red'
                        disabled
                        defaultValue={'600'}
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>거래처</th>
                    <td colSpan={3}>
                      <input type='text' className='my_input' />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        }
        footer={
          <div className='flex_end'>
            <TotalBtnPublish btnText='수정' className='grey1' />
          </div>
        }
      />

      <BasicModalPublish
        modalClass='title_pr15'
        modalTitle='❗️이미 등록되어 있는 품목입니다.'
        modalText={
          <>
            해당 품목으로는 수정할 수 없습니다.
            <br />
            <span className='point modal_point'>
              카테고리 1, 2, 3을 확인하세요!
            </span>
          </>
        }
        showOneBtn={false}
        showTwoBtns
      />

      <BasicModalPublish
        modalClass='p_mg'
        modalTitle='❗업로드 전 주의사항'
        modalText={
          <>
            <span className='t-left flex_row lh-160 mb-16px'>
              1. 파일을 업로드 양식에 맞게 작성해주세요!
              <br />
              2. 중복되는 품목은 업로드되지 않아요!
              <br />
              3. 업로드 완료 후 결과지를 확인하세요!
            </span>

            <span className='file_upload_wrap'>
              <span>업로드할 파일을 끌어오세요.</span>
            </span>
          </>
        }
        showOneBtn={false}
        showTwoBtns
        TwoBtnsText2='업로드'
      />

      <BasicModalPublish
        modalTitle={
          <>
            <span className='excel' />
            업로드가 완료되었습니다.
          </>
        }
        modalText={
          <>
            결과지를 확인하세요.
            <br />
            (등록실패 : 0,000 건)
          </>
        }
      />

      <MaterialRegisterPublish />
    </>
  );
};

export default MaterialRegisterModalPublish;
