import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import RangeDatepicker from '../../common/components/datepicker/RangeDatepicker';
import CustomInputSelectPublish from '../../common/components/selectbox/CustomInputSelectPublish';

const TransactionHistoryPublish3 = () => {
  return (
    <>
      <h3 className='title'>거래 내역 조회</h3>
      <section className='main_filter'>
        <div className='flex_row_between_center'>
          <div className='flex_row_center g-8px'>
            <CustomInputSelectPublish
              options={[
                { value: '', label: '선택' },
                { value: 'option2', label: '[abcde123]스트라우만' },
              ]}
              // onSelect={handleSelect}
              // defaultValue='option1'
              className='w-260px'
              selectLabel='거래처'
            />
            <RangeDatepicker
              format='month'
              className='month'
              classNameEnd='month'
            />
            <TotalBtnPublish btnText='검색' className='color1 search_btn' />
          </div>
          <TotalBtnPublish btnText='엑셀파일 업로드' className='grey2 upload' />
        </div>
      </section>

      <section className='main_contents'>
        <div className='flex_row_between'>
          <div>
            <h5 className='sub_title'>목록</h5>
            <p className='total mb-10px'>
              검색기록 <b className='point'>20</b>건
            </p>
          </div>
          <div className='flex_row_center g-8px'>
            <TotalBtnPublish className='grey2 excel' btnText='엑셀 다운로드' />
            <TotalBtnPublish className='grey2 pdf' btnText='PDF 출력' />
          </div>
        </div>

        <div className='table_wrap'>
          <table className='my_table web minw-1590px'>
            <colgroup>
              <col />
              <col style={{ width: '20%' }} />
              <col />
              <col />
              <col style={{ width: '12%' }} />
            </colgroup>
            <thead className='h-80px'>
              <tr>
                <th rowSpan={2}>Calendar Day</th>
                <th rowSpan={2}>Material</th>
                <th>Invoiced Amount</th>
                <th>Invoiced Quantity</th>
                <th>Price per Unit(excl, Tax)</th>
                <th>Initial Balance</th>
                <th>Payment</th>
                <th>Current Balance</th>
              </tr>
              <tr>
                <th>KRW</th>
                <th>PC</th>
                <th>KRW/PC</th>
                <th>KRW</th>
                <th>KRW</th>
                <th>KRW</th>
              </tr>
            </thead>
            <tbody>
              {[
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                18,
              ].map((item) => (
                <tr key={item}>
                  <td>2025.05.15</td>
                  <td className='t-left'>
                    BLT ∅4.1mm RC, SLA 8mm, TiZr, Loxim
                  </td>
                  <td className='t-right'>9,904,059</td>
                  <td className='t-right'>2</td>
                  <td className='t-right'>178,786,50</td>
                  <td className='t-right'>-</td>
                  <td className='t-right'>10,153,604</td>
                  <td className='t-right'>2,018,859</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
};

export default TransactionHistoryPublish3;
