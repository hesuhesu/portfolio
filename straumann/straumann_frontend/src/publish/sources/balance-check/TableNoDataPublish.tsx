import { Tooltip } from 'react-tooltip';

const TableNoDataPublish = () => {
  return (
    <>
      <Tooltip id='table-tooltip' className='' />

      <h3 className='title web'>거래 잔액 확인</h3>
      <section className='main_contents'>
        <h5 className='sub_title'>목록</h5>
        <p className='total mb-10px'>
          검색기록 <b className='point'>0</b>건
        </p>

        <div className='table_wrap'>
          <table className='my_table web'>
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
              <tr>
                <td colSpan={8}>데이터 자료가 없습니다.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
};

export default TableNoDataPublish;
