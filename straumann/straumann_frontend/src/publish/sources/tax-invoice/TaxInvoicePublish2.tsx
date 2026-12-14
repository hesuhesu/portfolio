import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import CustomInputSelectPublish from '../../common/components/selectbox/CustomInputSelectPublish';
import CustomSelectPublish from '../../common/components/selectbox/CustomSelectPublish';

const TaxInvoicePublish2 = () => {
  return (
    <>
      <h3 className='title web'>세금계산서 내역 조회</h3>
      <section className='main_filter'>
        <div className='flex_row_center_wrap g-8px'>
          <CustomSelectPublish
            options={[
              { value: 'option1', label: '2026' },
              { value: 'option2', label: '2025' },
              { value: 'option3', label: '2024' },
              { value: 'option4', label: '2023' },
              { value: 'option5', label: '2022' },
            ]}
            // onSelect={handleSelect}
            // defaultValue='option1'
            className='w-181px'
            selectLabel='조회기간'
          />
          <div className='flex_row_center g-8px'>
            <CustomInputSelectPublish
              options={[
                { value: 'option1', label: '전체' },
                { value: 'option2', label: '[abcde123]스트라우만' },
              ]}
              // onSelect={handleSelect}
              // defaultValue='option1'
              className='w-260px'
              selectLabel='거래처'
            />
            <TotalBtnPublish btnText='검색' className='color1 search_btn' />
          </div>
        </div>
      </section>

      <section className='main_contents'>
        <div className='sub_title_sec'>
          <h5 className='sub_title'>목록</h5>
          <p className='total mb-10px'>
            검색기록 <b className='point'>20</b>건
          </p>
        </div>

        <div className='flex_row g-20px web'>
          <div className='table_wrap'>
            <table className='my_table minw-700px'>
              <colgroup>
                <col style={{ width: '15%' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>작성일자</th>
                  <th>합계금액</th>
                  <th>공급가액</th>
                  <th>세액</th>
                </tr>
              </thead>
              <tbody>
                {[
                  0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                  18,
                ].map((item) => (
                  <tr className='pointer' key={item}>
                    <td>2025.05.15</td>
                    <td className='t-right'>9,904,059</td>
                    <td className='t-right'>178,786,50</td>
                    <td className='t-right'>2,018,859</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className='viewer_wrap no_data web'>
            <p className='no_data_text'>
              세금계산서 내역을 선택하면
              <br />
              미리보기 화면이 표시됩니다.
            </p>
          </div>
        </div>

        {/* Mobile Table */}
        <table className='my_table col_table mo_table'>
          <colgroup>
            <col style={{ width: '100px' }} />
          </colgroup>
          {[
            0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
          ].map((item) => (
            <tbody key={item}>
              <tr>
                <th>작성일자</th>
                <td>2025.05.15</td>
              </tr>
              <tr>
                <th>합계금액</th>
                <td>5,090,830</td>
              </tr>
              <tr>
                <th>공급가액</th>
                <td>19,570,647</td>
              </tr>
              <tr>
                <th>세액</th>
                <td>90.015</td>
              </tr>
              <tr>
                <th>상세보기</th>
                <td>
                  <TotalBtnPublish
                    btnText='상세보기'
                    className='color1 w-72px h-28px f-14px'
                  />
                </td>
              </tr>
            </tbody>
          ))}
        </table>
      </section>
    </>
  );
};

export default TaxInvoicePublish2;
