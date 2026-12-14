import { Tooltip } from 'react-tooltip';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import CustomInputSelectPublish from '../../common/components/selectbox/CustomInputSelectPublish';

const BalanceCheckPublish3 = () => {
  return (
    <>
      <Tooltip id='table-tooltip' className='' />

      <h3 className='title web'>거래 잔액 확인</h3>
      <section className='main_filter'>
        <div className='flex_row_between_center'>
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
          <TotalBtnPublish btnText='엑셀파일 업로드' className='grey2 upload' />
        </div>
      </section>

      <section className='main_contents'>
        <h5 className='sub_title'>목록</h5>
        <p className='total mb-10px'>
          검색기록 <b className='point'>20</b>건
        </p>

        <div className='table_wrap'>
          <table className='my_table web minw-1000px'>
            <colgroup></colgroup>
            <thead className='h-80px'>
              <tr>
                <th rowSpan={2}>
                  기준일
                  <br />
                  (전일기준)
                </th>
                <th rowSpan={2}>전체잔액</th>
                <th colSpan={6}>구간별 잔액</th>
              </tr>
              {/* 테이블 툴팁 정확한 문구 고객사 확인 필요 */}
              <tr>
                <th
                  data-tooltip-id='table-tooltip'
                  data-tooltip-content='주문일 기준 3개월이내 구간 금액'
                >
                  90일이내
                </th>
                <th
                  data-tooltip-id='table-tooltip'
                  data-tooltip-content='주문일 기준 3개월 금액'
                >
                  91일 ~ 120일
                </th>
                <th
                  data-tooltip-id='table-tooltip'
                  data-tooltip-content='주문일 기준 4개월 금액'
                >
                  121일 ~ 150일
                </th>
                <th
                  data-tooltip-id='table-tooltip'
                  data-tooltip-content='주문일 기준 5개월 금액'
                >
                  151일 ~ 180일
                </th>
                <th
                  data-tooltip-id='table-tooltip'
                  data-tooltip-content='주문일 기준 6개월 금액'
                >
                  181일 ~ 210일
                </th>
                <th
                  data-tooltip-id='table-tooltip'
                  data-tooltip-content='주문일 기준 7개월 이상 구간 금액'
                >
                  211일
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                18,
              ].map((item) => (
                <tr key={item}>
                  <td>2025.05.15</td>
                  <td className='t-right'>48,274,503</td>
                  <td className='t-right'>9,904,059</td>
                  <td className='t-right'>5,090,830</td>
                  <td className='t-right'>19,570,647</td>
                  <td className='t-right'>4,155,663</td>
                  <td className='t-right'>10,153,604</td>
                  <td className='t-right'>-</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
};

export default BalanceCheckPublish3;
