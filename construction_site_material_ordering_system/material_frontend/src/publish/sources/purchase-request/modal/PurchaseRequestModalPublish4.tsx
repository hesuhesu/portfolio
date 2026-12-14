import ModalBtnPublish from '../../../common/components/button/ModalBtnPublish';
import TotalBtnPublish from '../../../common/components/button/TotalBtnPublish';
import CommonModalPublish from '../../../common/components/modal/CommonModalPublish';
import CustomSelectPublish from '../../../common/components/selectbox/CustomSelectPublish';
import PurchaseRequestPublish from '../PurchaseRequestPublish';

const PurchaseRequestModalPublish4 = () => {
  return (
    <>
      {/* 구매요청 - 요청 자제 검색(자재요청과 동일, 문구만 변경) */}
      <CommonModalPublish
        title='자재 구매요청'
        modalClass='m_md'
        children={
          <>
            <p className='rocket_search'>3단계 로켓검색</p>
            <p className='rocket_search no_icon'>
              🙅‍ 바쁘니까 품명, 규격 다 입력하지마세요!
            </p>
            <div className='table_wrap'>
              <table className='my_table col_table modal_table'>
                <colgroup>
                  <col style={{ width: '100px' }} />
                  <col style={{ width: '175px' }} />
                  <col style={{ width: '100px' }} />
                  <col style={{ width: '' }} />
                </colgroup>
                <tbody>
                  <tr>
                    <th>검색어</th>
                    <td colSpan={3}>
                      <div className='sc_input_wrap'>
                        <input
                          type='text'
                          className='my_input search_input'
                          placeholder='빠르게 한 단어만 입력하세요!'
                        />
                        <button className='search-btn-icon' />
                      </div>
                      <div className='search_result'>
                        <div className='my_textarea_wrap'>
                          <textarea
                            className='my_textarea'
                            placeholder='요청하실 자재의 
품목, 규격등을 입력하세요.'
                            style={{ minHeight: '210px' }}
                          ></textarea>
                        </div>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <th>카테고리1</th>
                    <td colSpan={3}>
                      <CustomSelectPublish
                        options={[{ value: 'option1', label: '건설사' }]}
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
                        options={[{ value: 'option1', label: '건설사' }]}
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
                        options={[{ value: 'option1', label: '건설사' }]}
                        // onSelect={handleSelect}
                        defaultValue='option1'
                        className=''
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>단위</th>
                    <td>
                      <input type='text' className='my_input' disabled />
                    </td>
                    <th>단가</th>
                    <td>
                      <input
                        type='text'
                        className='my_input t-right'
                        disabled
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>요청수량</th>
                    <td colSpan={3}>
                      <input
                        type='text'
                        className='my_input'
                        placeholder='수량을 입력해주세요.'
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
            <TotalBtnPublish btnText='담기' className='color1 h-42px' />
          </div>
        }
      />

      <CommonModalPublish
        title='자재 구매요청'
        modalClass='m_md'
        children={
          <>
            <p className='rocket_search'>3단계 로켓검색</p>
            <p className='rocket_search no_icon'>
              🙅‍ 바쁘니까 품명, 규격 다 입력하지마세요!
            </p>
            <div className='table_wrap'>
              <table className='my_table col_table modal_table'>
                <colgroup>
                  <col style={{ width: '100px' }} />
                  <col style={{ width: '175px' }} />
                  <col style={{ width: '100px' }} />
                  <col style={{ width: '' }} />
                </colgroup>
                <tbody>
                  <tr>
                    <th>검색어</th>
                    <td colSpan={3}>
                      <div className='sc_input_wrap'>
                        <input
                          type='text'
                          className='my_input search_input'
                          placeholder='빠르게 한 단어만 입력하세요!'
                          value={'없는단어'}
                        />
                        <button className='search-btn-icon' />
                      </div>
                      <div className='search_result no_data'>
                        <p>
                          “<span className='t-red'>없는단어</span>” 에 대한 검색
                          결과가 없습니다.
                        </p>
                        <div className='no_data_examp'>
                          <li>검색어를 한 단어로 줄여보세요.</li>
                          <li>
                            검색어가 두 단어 이상인지 확인해보세요.
                            <br />
                            <div className='example'>
                              ex)
                              <span className='t-red'>
                                잘못된 검색 🙅🏻‍♂️ “SUS304”
                              </span>
                              <br />
                              올바른 검색 🙆🏻‍♂️ “SUS”, “304”
                              <br />
                              <span className='t-primary'>
                                한 단어만 입력해도 충분합니다.
                              </span>
                            </div>
                          </li>
                          <li>직접 입력은 충분히 검색 후, 없을 때만!</li>
                        </div>
                        <ModalBtnPublish
                          btnText='직접 입력해서 요청하기'
                          className='line'
                        />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <th>카테고리1</th>
                    <td colSpan={3}>
                      <CustomSelectPublish
                        options={[{ value: 'option1', label: '건설사' }]}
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
                        options={[{ value: 'option1', label: '건설사' }]}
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
                        options={[{ value: 'option1', label: '건설사' }]}
                        // onSelect={handleSelect}
                        defaultValue='option1'
                        className=''
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>단위</th>
                    <td>
                      <input type='text' className='my_input' disabled />
                    </td>
                    <th>단가</th>
                    <td>
                      <input
                        type='text'
                        className='my_input t-right'
                        disabled
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>요청수량</th>
                    <td colSpan={3}>
                      <input
                        type='text'
                        className='my_input'
                        placeholder='수량을 입력해주세요.'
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
            <TotalBtnPublish btnText='담기' className='color1 h-42px' />
          </div>
        }
      />

      <CommonModalPublish
        title='자재 구매요청'
        modalClass='m_md'
        children={
          <>
            <p className='rocket_search'>3단계 로켓검색</p>
            <p className='rocket_search no_icon'>
              🙅‍ 바쁘니까 품명, 규격 다 입력하지마세요!
            </p>
            <div className='table_wrap'>
              <table className='my_table col_table modal_table'>
                <colgroup>
                  <col style={{ width: '100px' }} />
                  <col style={{ width: '175px' }} />
                  <col style={{ width: '100px' }} />
                  <col style={{ width: '' }} />
                </colgroup>
                <tbody>
                  <tr>
                    <th>검색어</th>
                    <td colSpan={3}>
                      <div className='sc_input_wrap'>
                        <input
                          type='text'
                          className='my_input search_input'
                          placeholder='빠르게 한 단어만 입력하세요!'
                        />
                        <button className='search-btn-icon' />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <th>카테고리1</th>
                    <td colSpan={3}>
                      <CustomSelectPublish
                        options={[{ value: 'option1', label: '건설사' }]}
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
                        options={[{ value: 'option1', label: '건설사' }]}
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
                        options={[{ value: 'option1', label: '건설사' }]}
                        // onSelect={handleSelect}
                        defaultValue='option1'
                        className=''
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>단위</th>
                    <td>
                      <input type='text' className='my_input' disabled />
                    </td>
                    <th>단가</th>
                    <td>
                      <input
                        type='text'
                        className='my_input t-right'
                        disabled
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>요청수량</th>
                    <td colSpan={3}>
                      <input
                        type='text'
                        className='my_input'
                        placeholder='수량을 입력해주세요.'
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
            <TotalBtnPublish btnText='담기' className='color1 h-42px' />
          </div>
        }
      />

      <CommonModalPublish
        title='요청 자재 검색'
        modalClass='m_md'
        children={
          <>
            <p className='rocket_search'>3단계 로켓검색</p>
            <div className='table_wrap'>
              <table className='my_table col_table modal_table'>
                <colgroup>
                  <col style={{ width: '100px' }} />
                  <col style={{ width: '' }} />
                </colgroup>
                <tbody>
                  <tr>
                    <th>카테고리1</th>
                    <td>
                      <CustomSelectPublish
                        options={[{ value: 'option1', label: 'PIPE, 파이프' }]}
                        // onSelect={handleSelect}
                        defaultValue='option1'
                        className=''
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>카테고리2</th>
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
                    <th>카테고리3</th>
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
          </>
        }
        footer={
          <div className='flex_end g-6px'>
            <TotalBtnPublish btnText='취소' className='grey2' />
            <TotalBtnPublish btnText='신청' className='color1' />
          </div>
        }
      />

      <PurchaseRequestPublish />
    </>
  );
};

export default PurchaseRequestModalPublish4;
