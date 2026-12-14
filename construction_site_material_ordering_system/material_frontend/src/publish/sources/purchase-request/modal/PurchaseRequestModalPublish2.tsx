import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import CommonModalPublish from '../../../common/components/modal/CommonModalPublish';
import CustomSelectPublish from '../../../common/components/selectbox/CustomSelectPublish';
import PurchaseRequestPublish from '../PurchaseRequestPublish';

const PurchaseRequestModalPublish2 = () => {
  return (
    <>
      {/* 구매요청 - 품목변경 모달(자재요청과 동일) */}
      <CommonModalPublish
        title='품목변경'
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
                        disabled
                      />
                    </td>
                    <th>지급구분</th>
                    <td>
                      <CustomSelectPublish
                        options={[{ value: 'option1', label: '구분' }]}
                        // onSelect={handleSelect}
                        defaultValue='option1'
                        className=''
                        disabled
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>카테고리1</th>
                    <td colSpan={3}>
                      <CustomSelectPublish
                        options={[{ value: 'option1', label: '구분' }]}
                        // onSelect={handleSelect}
                        defaultValue='option1'
                        className=''
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>카테고리2</th>
                    <td colSpan={3}>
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
                    <th>카테고리3</th>
                    <td colSpan={3}>
                      <CustomSelectPublish
                        options={[{ value: 'option1', label: '80A' }]}
                        // onSelect={handleSelect}
                        defaultValue='option1'
                        className=''
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>품명</th>
                    <td colSpan={3}>
                      <input type='text' className='my_input' disabled />
                    </td>
                  </tr>
                  <tr>
                    <th>재질,규격</th>
                    <td colSpan={3}>
                      <input type='text' className='my_input' disabled />
                    </td>
                  </tr>
                  <tr>
                    <th>스펙1</th>
                    <td colSpan={3}>
                      <input type='text' className='my_input' disabled />
                    </td>
                  </tr>
                  <tr>
                    <th>스펙2</th>
                    <td colSpan={3}>
                      <input type='text' className='my_input' disabled />
                    </td>
                  </tr>
                  <tr>
                    <th>스펙3</th>
                    <td colSpan={3}>
                      <input type='text' className='my_input' disabled />
                    </td>
                  </tr>
                  <tr>
                    <th>사이즈</th>
                    <td>
                      <CustomSelectPublish
                        options={[{ value: 'option1', label: '80A' }]}
                        // onSelect={handleSelect}
                        defaultValue='option1'
                        className=''
                        disabled
                      />
                    </td>
                    <th>단위</th>
                    <td>
                      <input type='text' className='my_input' disabled />
                    </td>
                  </tr>
                  <tr>
                    <th>거래처</th>
                    <td>
                      <CustomSelectPublish
                        options={[{ value: 'option1', label: '80A' }]}
                        // onSelect={handleSelect}
                        defaultValue='option1'
                        className=''
                        disabled
                      />
                    </td>
                    <th>단가</th>
                    <td>
                      <input
                        type='text'
                        className='my_input t-right'
                        disabled
                        defaultValue={'540,000'}
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </>
        }
        footer={
          <div className='flex_end'>
            <TotalBtnPublish btnText='변경완료' className='color1' />
          </div>
        }
      />

      <PurchaseRequestPublish />
    </>
  );
};

export default PurchaseRequestModalPublish2;
