import { useEffect, useMemo, useState } from 'react';
import {
  defaultGetNewStatisticsCommonApiForm,
  GetNewStatisticsHqMonitoringForm,
} from '../../../../../auto_interfaces/신규통계컨트롤러';
import { formatMillionsKo } from '../../../../../common/utils/formater';
import { useDynamicSearchParams } from '../../../../../common/hooks/useDynamicSearchParams';

const ThirdList = ({
  getNewStatisticsHqMonitoring,
  handleMonitoringSort,
}: {
  getNewStatisticsHqMonitoring: GetNewStatisticsHqMonitoringForm;
  handleMonitoringSort: (monitoringSort: string) => any;
}) => {
  const { searchParams } = useDynamicSearchParams(
    defaultGetNewStatisticsCommonApiForm,
    [],
    false,
    true,
  );
  const currentMonitoringSort = searchParams.monitoringSort;

  const list = getNewStatisticsHqMonitoring?.list ?? [];

  const summary = useMemo(() => {
    const totalCustomerSales = list.reduce(
      (sum, item) => sum + Number(item.customerSales || 0),
      0,
    );

    const totalDeliveryAmount = list.reduce(
      (sum, item) => sum + Number(item.hqDeliveryAmount || 0),
      0,
    );

    const avgPurchaseRate =
      list.length > 0
        ? list.reduce(
            (sum, item) => sum + Number(item.hqPurchaseRate || 0),
            0,
          ) / list.length
        : 0;

    const avgAsp =
      list.length > 0
        ? list.reduce((sum, item) => sum + Number(item.asp || 0), 0) /
          list.length
        : 0;

    const avgDeliveryRate =
      list.length > 0
        ? list.reduce(
            (sum, item) => sum + Number(item.hqDeliveryRate || 0),
            0,
          ) / list.length
        : 0;

    return {
      totalCustomerSales,
      totalDeliveryAmount,
      avgPurchaseRate,
      avgAsp,
      avgDeliveryRate,
    };
  }, [list]);

  const [latestTotalCount, setLatestTotalCount] = useState<number>(0);

  useEffect(() => {
    if (!getNewStatisticsHqMonitoring) return;

    setLatestTotalCount(getNewStatisticsHqMonitoring.totalCount);
  }, [getNewStatisticsHqMonitoring]);

  const getStatusClass = (status: string) => {
    switch (status) {
      case '정상':
        return 'color-8';
      case '주의':
        return 'color-9';
      case '위험':
        return 'color-3';
      default:
        return 'color-7';
    }
  };

  return (
    <>
      <div className="myaccordion active">
        <div className="myaccordion_header">
          <h3 className="card_heading">
            상태 모니터링
            <span className="sub_point">지점매입 분석</span>
          </h3>
          <div className="myaccordion_toolbar">
            <span className="f-12 color-70 f-regular">단위 만원</span>
          </div>
        </div>
        <div className="myaccordion_content light">
          <div className="table_scroll">
            <table className="table table-bordered my_table">
              <colgroup>
                <col style={{ width: '120px' }} />
                <col style={{ width: '200px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>
                    <div className="table_sort_wrap">
                      순위
                      <div
                        className="sort_wrap"
                        onClick={() => handleMonitoringSort('A')}
                      >
                        <div className="up">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-up${currentMonitoringSort === 'Aa' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                        <div className="down">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-down${currentMonitoringSort === 'Ad' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </th>
                  <th>
                    <div className="table_sort_wrap">
                      가맹점명
                      <div
                        className="sort_wrap"
                        onClick={() => handleMonitoringSort('B')}
                      >
                        <div className="up">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-up${currentMonitoringSort === 'Ba' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                        <div className="down">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-down${currentMonitoringSort === 'Bd' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </th>
                  <th>
                    <div className="table_sort_wrap">
                      <div
                        className="guide_tooltip_icon"
                        data-tooltip-id="table-tooltip"
                        data-tooltip-content="가맹점이 고객에게 판매한 매출액의 합 (판매, 수리, 체험)"
                      >
                        !
                      </div>
                      고객 판매 매출
                      <div
                        className="sort_wrap"
                        onClick={() => handleMonitoringSort('C')}
                      >
                        <div className="up">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-up${currentMonitoringSort === 'Ca' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                        <div className="down">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-down${currentMonitoringSort === 'Cd' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </th>
                  <th>
                    <div className="table_sort_wrap">
                      <div
                        className="guide_tooltip_icon"
                        data-tooltip-id="table-tooltip"
                        data-tooltip-content="가맹점에서 본사로부터 상품 매입금액"
                      >
                        !
                      </div>
                      본사 물류 납품액
                      <span className="f-12">(합계)</span>
                      <div
                        className="sort_wrap"
                        onClick={() => handleMonitoringSort('D')}
                      >
                        <div className="up">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-up${currentMonitoringSort === 'Da' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                        <div className="down">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-down${currentMonitoringSort === 'Dd' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </th>
                  <th className="p-6px">
                    <div className="table_sort_wrap">
                      <div
                        className="guide_tooltip_icon"
                        data-tooltip-id="table-tooltip"
                        data-tooltip-content={`매출액 대비 본사로부터 매입한 금액의 비율\n본사물류납품액(6) / 고객판매매출(5) * 100`}
                      >
                        !
                      </div>
                      <div className="d-flex flex-column">
                        본사 매입률
                        <span className="f-12">(금액기준)</span>
                      </div>

                      <div
                        className="sort_wrap"
                        onClick={() => handleMonitoringSort('E')}
                      >
                        <div className="up">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-up${currentMonitoringSort === 'Ea' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                        <div className="down">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-down${currentMonitoringSort === 'Ed' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </th>
                  <th className="p-6px">
                    <div className="table_sort_wrap">
                      <div
                        className="guide_tooltip_icon"
                        data-tooltip-id="table-tooltip"
                        data-tooltip-content="고객판매매출액 / 판매상품 개수"
                      >
                        !
                      </div>
                      <div className="d-flex flex-column">
                        ASP
                        <span className="f-12">(평균단가)</span>
                      </div>

                      <div
                        className="sort_wrap"
                        onClick={() => handleMonitoringSort('F')}
                      >
                        <div className="up">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-up${currentMonitoringSort === 'Fa' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                        <div className="down">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-down${currentMonitoringSort === 'Fd' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </th>
                  <th className="p-6px">
                    <div className="table_sort_wrap">
                      <div
                        className="guide_tooltip_icon"
                        data-tooltip-id="table-tooltip"
                        data-tooltip-content="본사로부터 주문해서 매입한 보청기 수 / 고객에게 판매한 개수"
                      >
                        !
                      </div>
                      <div className="d-flex flex-column">
                        <div className="d-flex flex-row">
                          본사 납품비율
                          <span className="f-12">(수량기준)</span>
                        </div>
                        <span className="f-12">본사납품댓수/고객판매</span>
                      </div>

                      <div
                        className="sort_wrap"
                        onClick={() => handleMonitoringSort('G')}
                      >
                        <div className="up">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-up${currentMonitoringSort === 'Ga' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                        <div className="down">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-down${currentMonitoringSort === 'Gd' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </th>
                  <th>
                    <div className="table_sort_wrap">
                      <div
                        className="guide_tooltip_icon"
                        data-tooltip-id="table-tooltip"
                        data-tooltip-content={`정상 80% 이상\n주의 60~80%\n위험 60% 미만`}
                      >
                        !
                      </div>
                      상태
                      <div
                        className="sort_wrap"
                        onClick={() => handleMonitoringSort('H')}
                      >
                        <div className="up">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-up${currentMonitoringSort === 'Ha' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                        <div className="down">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-down${currentMonitoringSort === 'Hd' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {latestTotalCount > list.length
                  ? Array.from({ length: latestTotalCount }).map((row) => (
                      <tr></tr>
                    ))
                  : list.map((item, index) => (
                      <tr key={item.franchiseId}>
                        <td className="text-center">{item.monitoringRank}</td>

                        <td className="text-start">
                          {item.franchiseName || '-'}
                        </td>

                        <td className="text-end">
                          {formatMillionsKo(item.customerSales)}
                        </td>

                        <td className="text-end">
                          {formatMillionsKo(item.hqDeliveryAmount)}
                        </td>

                        <td className="text-end">
                          {Number(item.hqPurchaseRate || 0).toFixed(2)}%
                        </td>

                        <td className="text-end">
                          {formatMillionsKo(item.asp)}
                        </td>

                        <td className="text-end f-bold">
                          <div className="d-flex flex-row align-items-center justify-content-end">
                            <div
                              className="guide_tooltip_icon"
                              data-tooltip-id="table-tooltip"
                              data-tooltip-content={`${item.hqDeliveryQty}대 / ${item.customerSaleQty}대`}
                            >
                              !
                            </div>
                            {Number(item.hqDeliveryRate || 0).toFixed(2)}%
                          </div>
                        </td>

                        <td className="text-center">
                          <span
                            className={`pill_status ${getStatusClass(item.status)} h-30px`}
                          >
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}

                <tr className="sum">
                  <td colSpan={2} className="f-bold text-center">
                    합계({getNewStatisticsHqMonitoring?.totalCount ?? 0}개점)
                  </td>

                  <td className="text-end">
                    {formatMillionsKo(summary.totalCustomerSales)}
                  </td>

                  <td className="text-end">
                    {formatMillionsKo(summary.totalDeliveryAmount)}
                  </td>

                  <td className="text-end">
                    {summary.avgPurchaseRate.toFixed(2)}%
                  </td>

                  <td className="text-end">
                    {formatMillionsKo(summary.avgAsp)}
                  </td>

                  <td className="text-end f-bold">
                    {summary.avgDeliveryRate.toFixed(2)}%
                  </td>

                  <td className="text-center">-</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default ThirdList;
