import dayjs from 'dayjs';
import { useAtomValue } from 'jotai';
import DonutChart1 from '../../../../common/components/chart/DonutChart1';
import DonutChart2 from '../../../../common/components/chart/DonutChart2';
import EmptyTr from '../../../../common/components/EmptyTr';
import { jwtInfo } from '../../../../common/state';
import { formatComma } from '../../../../common/utils/formatComma';
import { isInternalUser } from '../../../../common/utils/role';
import {
  GetDashboardContractForm,
  GetDashboardMonthMaterialForm,
  GetDashboardTransactionForm,
  GetDashboardVendorSalesForm,
} from '../../../../interfaces/대시보드';

const BottomSection = ({
  getDashboardMonthMaterial,
  getDashboardVendorSales,
  getDashboardTransaction,
  getDashboardContract,
}: {
  getDashboardMonthMaterial: GetDashboardMonthMaterialForm[];
  getDashboardVendorSales: GetDashboardVendorSalesForm[];
  getDashboardTransaction: GetDashboardTransactionForm[];
  getDashboardContract: GetDashboardContractForm[];
}) => {
  const jwt = useAtomValue(jwtInfo);

  return (
    <>
      {isInternalUser(jwt?.role) ? (
        <div className='dashoboard_sec responsive'>
          <div className='flex_row g-20px charts_sec_wrap'>
            <section className='main_contents minw-300px'>
              <h5 className='sub_title'>제품별 월매출</h5>
              <DonutChart1 data={getDashboardMonthMaterial} />
            </section>
            <section className='main_contents minw-300px'>
              <h5 className='sub_title'>거래처 매출 순위</h5>
              <DonutChart2 data={getDashboardVendorSales} />
            </section>
          </div>

          <section className='main_contents overflow_hidden'>
            <h5 className='sub_title'>계약 목록</h5>
            <div className='table_wrap'>
              <table className='my_table minw-720px'>
                <colgroup>
                  <col style={{ width: '100px' }} />
                  <col style={{ width: '28%' }} />
                  <col />
                  <col />
                  <col style={{ width: '15%' }} />
                  <col style={{ width: '100px' }} />
                </colgroup>
                <thead>
                  <tr>
                    <th>계약일</th>
                    <th>거래처명</th>
                    <th>계약금액</th>
                    <th>총 사용금액</th>
                    <th>담당자</th>
                    <th>계약상태</th>
                  </tr>
                </thead>
                <tbody>
                  {getDashboardContract?.length > 0 ? (
                    getDashboardContract?.map((item, index) => (
                      <tr key={index}>
                        <td>
                          {item.contractDate
                            ? dayjs(item.contractDate).format('YYYY.MM.DD')
                            : '-'}
                        </td>
                        <td>{item.vendorName ? item.vendorName : '-'}</td>
                        <td className='t-right'>
                          {!Number.isNaN(Number(item.contractAmount))
                            ? formatComma(item.contractAmount)
                            : '-'}
                        </td>
                        <td className='t-right'>
                          {!Number.isNaN(Number(item.usedAmount))
                            ? formatComma(item.usedAmount)
                            : '-'}
                        </td>
                        <td>
                          {item.personInChargeName
                            ? item.personInChargeName
                            : '-'}
                        </td>
                        <td>
                          {Number(item.usedAmount) <
                            Number(item.contractAmount) * 0.2 && (
                            <span className='status orange'>종료예정</span>
                          )}
                          {Number(item.usedAmount) >=
                            Number(item.contractAmount) * 0.2 &&
                            Number(item.usedAmount) <
                              Number(item.contractAmount) && (
                              <span className='status blue'>진행중</span>
                            )}
                          {Number(item.usedAmount) >=
                            Number(item.contractAmount) && (
                            <span className='status grey'>종료</span>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <EmptyTr colSpan={5} />
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      ) : (
        <div className='dashoboard_sec'>
          <section className='main_contents'>
            <h5 className='sub_title'>최근 거래 내역</h5>
            <table className='my_table'>
              <colgroup>
                <col style={{ width: '13%' }} />
                <col style={{ width: '17%' }} />
                <col />
                <col style={{ width: '13%' }} />
                <col style={{ width: '14%' }} />
                <col style={{ width: '14%' }} />
                {/* <col style={{ width: '100px' }} /> */}
              </colgroup>
              <thead>
                <tr>
                  <th>거래일</th>
                  <th>거래처명</th>
                  <th>품목</th>
                  <th>수량</th>
                  <th>단가</th>
                  <th>금액</th>
                  {/* <th>미리보기</th> */}
                </tr>
              </thead>
              <tbody>
                {getDashboardTransaction?.length > 0 ? (
                  getDashboardTransaction?.map((item, index) => (
                    <tr key={index}>
                      <td>
                        {item.contractDate
                          ? dayjs(item.contractDate).format('YYYY.MM.DD')
                          : '-'}
                      </td>
                      <td>{item.name ? item.name : '-'}</td>
                      <td>{item.description ? item.description : '-'}</td>
                      <td className='t-right'>
                        {!Number.isNaN(Number(item.orderQuantity))
                          ? formatComma(item.orderQuantity)
                          : '-'}
                      </td>
                      <td className='t-right'>
                        {!Number.isNaN(Number(item.netPrice))
                          ? formatComma(item.netPrice)
                          : '-'}
                      </td>
                      <td className='t-right'>
                        {!Number.isNaN(Number(item.netValue))
                          ? formatComma(item.netValue)
                          : '-'}
                      </td>
                      {/* <td>
                        {(item === 0 || item === 4) && (
                        <span className='status blue'>납부완료</span>
                      )}
                      {item === 1 && (
                        <span className='status yellow'>입금대기</span>
                      )}
                      {item === 2 && (
                        <span className='status red'>반품요청</span>
                      )}
                      {item === 3 && (
                        <span className='status green'>입금완료</span>
                      )}
                      </td> */}
                    </tr>
                  ))
                ) : (
                  <EmptyTr colSpan={6} />
                )}
              </tbody>
            </table>
          </section>
          <section className='main_contents'>
            <h5 className='sub_title'>계약 목록</h5>
            <table className='my_table'>
              <colgroup>
                <col style={{ width: '13%' }} />
                <col style={{ width: '18%' }} />
                <col />
                <col />
                <col style={{ width: '15%' }} />
                <col style={{ width: '100px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>계약일</th>
                  <th>거래처명</th>
                  <th>계약금액</th>
                  <th>총 사용금액</th>
                  <th>담당자</th>
                  <th>계약상태</th>
                </tr>
              </thead>
              <tbody>
                {getDashboardContract?.length > 0 ? (
                  getDashboardContract?.map((item, index) => (
                    <tr key={index}>
                      <td>
                        {item.contractDate
                          ? dayjs(item.contractDate).format('YYYY.MM.DD')
                          : '-'}
                      </td>
                      <td>{item.vendorName ? item.vendorName : '-'}</td>
                      <td className='t-right'>
                        {!Number.isNaN(Number(item.contractAmount))
                          ? formatComma(item.contractAmount)
                          : '-'}
                      </td>
                      <td className='t-right'>
                        {!Number.isNaN(Number(item.usedAmount))
                          ? formatComma(item.usedAmount)
                          : '-'}
                      </td>
                      <td>
                        {item.personInChargeName
                          ? item.personInChargeName
                          : '-'}
                      </td>
                      <td>
                        {Number(item.usedAmount) <
                          Number(item.contractAmount) * 0.2 && (
                          <span className='status orange'>종료예정</span>
                        )}
                        {Number(item.usedAmount) >=
                          Number(item.contractAmount) * 0.2 &&
                          Number(item.usedAmount) <
                            Number(item.contractAmount) && (
                            <span className='status blue'>진행중</span>
                          )}
                        {Number(item.usedAmount) >=
                          Number(item.contractAmount) && (
                          <span className='status grey'>종료</span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <EmptyTr colSpan={5} />
                )}
              </tbody>
            </table>
          </section>
        </div>
      )}
    </>
  );
};

export default BottomSection;
