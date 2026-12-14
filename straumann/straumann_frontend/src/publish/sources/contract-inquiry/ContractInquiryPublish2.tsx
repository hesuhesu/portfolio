import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import CustomInputSelectPublish from '../../common/components/selectbox/CustomInputSelectPublish';

const ContractInquiryPublish2 = () => {
  return (
    <>
      {/* Mobile - 계약 조회 - 영업담당자(상단 검색필터만 추가) */}
      <h3 className='title web'>계약 조회</h3>
      <section className='main_filter'>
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
      </section>
      <section className='main_contents'>
        <div className='sub_title_sec'>
          <h5 className='sub_title'>목록</h5>
          <p className='total mb-10px'>
            검색기록 <b className='point'>20</b>건
          </p>
        </div>

        {/* Mobile Table */}
        <table className='my_table col_table mo_table line_bottom'>
          <colgroup>
            <col style={{ width: '100px' }} />
          </colgroup>
          {[
            0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
          ].map((item) => (
            <tbody key={item}>
              <tr>
                <th>계약일자 </th>
                <td>2025.05.15</td>
              </tr>
              <tr>
                <th>패키지 종류</th>
                <td>5,090,830</td>
              </tr>
              <tr>
                <th className='ptb-0px'>
                  <div className='th_flex3'>
                    계약 금액{' '}
                    <span className='mini_t'>(세금계산서 발행액)</span>
                  </div>
                </th>
                <td>19,570,647</td>
              </tr>
              <tr>
                <th>출고 가능금액</th>
                <td>5,090,830</td>
              </tr>

              <tr>
                <th>총 사용금액</th>
                <td>19,570,647</td>
              </tr>
              <tr>
                <th>남은 잔액</th>
                <td>0</td>
              </tr>
              <tr>
                <th>계약 확인</th>
                <td>
                  <TotalBtnPublish
                    btnText='확인'
                    className='color1 w-48px h-28px f-14px'
                  />
                </td>
              </tr>
            </tbody>
          ))}

          <tfoot>
            <tr>
              <th colSpan={2} className='th2'>
                총 합계
              </th>
            </tr>
            <tr>
              <th>계약 금액</th>
              <td>80,500,000</td>
            </tr>
            <tr>
              <th>출고 가능금액</th>
              <td>1,307,757</td>
            </tr>
            <tr>
              <th>총 사용금액</th>
              <td>1,000,546</td>
            </tr>
            <tr>
              <th>남은 잔액</th>
              <td>1,000,000</td>
            </tr>
          </tfoot>
        </table>
      </section>
    </>
  );
};

export default ContractInquiryPublish2;
