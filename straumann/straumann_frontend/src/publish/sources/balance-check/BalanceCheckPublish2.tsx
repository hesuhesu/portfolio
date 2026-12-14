import { Tooltip } from 'react-tooltip';
import TotalBtnPublish from '../../common/components/button/TotalBtnPublish';
import CustomInputSelectPublish from '../../common/components/selectbox/CustomInputSelectPublish';

const BalanceCheckPublish2 = () => {
  return (
    <>
      <Tooltip id='table-tooltip' className='' />

      <h3 className='title web'>거래 잔액 확인</h3>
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

        <div className='table_wrap web'>
          <table className='my_table minw-1000px'>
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
                <th>
                  <div className='th_flex2'>
                    기준일<span className='mini_t'>(전일기준)</span>
                  </div>
                </th>
                <td>2025.05.15</td>
              </tr>
              <tr>
                <th>전체 잔액</th>
                <td>48,274,503</td>
              </tr>
              <tr>
                <th className='th2' colSpan={2}>
                  구간별 잔액
                </th>
              </tr>
              <tr>
                <th>90일 이내</th>
                <td>9,904,059</td>
              </tr>
              <tr>
                <th>91일~120일</th>
                <td>5,090,830</td>
              </tr>
              <tr>
                <th>121일~150일</th>
                <td>19,570,647</td>
              </tr>
              <tr>
                <th>151일~180일</th>
                <td>4,155,663</td>
              </tr>
              <tr>
                <th>181일~210일</th>
                <td>10,153,604</td>
              </tr>
              <tr>
                <th>211일</th>
                <td>-</td>
              </tr>
            </tbody>
          ))}
        </table>
      </section>
    </>
  );
};

export default BalanceCheckPublish2;
