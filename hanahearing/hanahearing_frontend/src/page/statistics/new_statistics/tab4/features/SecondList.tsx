import {
  defaultGetNewStatisticsCommonApiForm,
  GetNewStatisticsHqProfitForm,
} from '../../../../../auto_interfaces/신규통계컨트롤러';
import { useDynamicSearchParams } from '../../../../../common/hooks/useDynamicSearchParams';
import { useEffect, useState } from 'react';

const SecondList = ({
  getNewStatisticsHqProfit,
  handleProfitSort,
}: {
  getNewStatisticsHqProfit: GetNewStatisticsHqProfitForm;
  handleProfitSort: (profitSort: string) => any;
}) => {
  const { searchParams } = useDynamicSearchParams(
    defaultGetNewStatisticsCommonApiForm,
    [],
    false,
    true,
  );
  const currentProfitSort = searchParams.profitSort;

  const [latestTotalCount, setLatestTotalCount] = useState<number>(0);

  useEffect(() => {
    if (!getNewStatisticsHqProfit) return;

    setLatestTotalCount(getNewStatisticsHqProfit.totalCount);
  }, [getNewStatisticsHqProfit]);

  return (
    <>
      <div className="myaccordion active">
        <div className="myaccordion_header">
          <h3 className="card_heading">
            가맹점 본사 총 영업이익
            <span className="sub_point">물류 마진 + 로열티</span>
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
                  <th rowSpan={2}>
                    <div className="table_sort_wrap">
                      기여도
                      <div
                        className="sort_wrap"
                        onClick={() => handleProfitSort('A')}
                      >
                        <div className="up">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-up${currentProfitSort === 'Aa' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                        <div className="down">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-down${currentProfitSort === 'Ad' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </th>
                  <th rowSpan={2}>
                    <div className="table_sort_wrap">
                      가맹점명
                      <div
                        className="sort_wrap"
                        onClick={() => handleProfitSort('B')}
                      >
                        <div className="up">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-up${currentProfitSort === 'Ba' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                        <div className="down">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-down${currentProfitSort === 'Bd' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </th>
                  <th colSpan={4}>
                    <div className="table_sort_wrap">본사 물류 수익</div>
                  </th>
                  <th rowSpan={2}>
                    <div className="table_sort_wrap">
                      <div
                        className="guide_tooltip_icon"
                        data-tooltip-id="table-tooltip"
                        data-tooltip-content="제품당 본부로 지급하는 금액"
                      >
                        !
                      </div>
                      로열티
                      <div
                        className="sort_wrap"
                        onClick={() => handleProfitSort('G')}
                      >
                        <div className="up">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-up${currentProfitSort === 'Ga' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                        <div className="down">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-down${currentProfitSort === 'Gd' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </th>
                  <th rowSpan={2}>
                    <div className="table_sort_wrap">
                      <div
                        className="guide_tooltip_icon"
                        data-tooltip-id="table-tooltip"
                        data-tooltip-content="로열티 + 물류마진"
                      >
                        !
                      </div>
                      본사 영업이익
                      <span className="f-12">(합계)</span>
                      <div
                        className="sort_wrap"
                        onClick={() => handleProfitSort('H')}
                      >
                        <div className="up">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-up${currentProfitSort === 'Ha' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                        <div className="down">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-down${currentProfitSort === 'Hd' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </th>
                </tr>
                <tr>
                  <th className="p-6px">
                    <div className="table_sort_wrap">
                      <div
                        className="guide_tooltip_icon"
                        data-tooltip-id="table-tooltip"
                        data-tooltip-content="가맹점이 본사로부터 매입하는 금액"
                      >
                        !
                      </div>
                      <div className="d-flex flex-column">
                        본사 물류 납품액
                        <span className="f-12">(본사 → 가맹)</span>
                      </div>

                      <div
                        className="sort_wrap"
                        onClick={() => handleProfitSort('C')}
                      >
                        <div className="up">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-up${currentProfitSort === 'Ca' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                        <div className="down">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-down${currentProfitSort === 'Cd' ? '-red' : ''}.svg`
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
                        data-tooltip-content="본사가 제조사로부터 매입하는 금액"
                      >
                        !
                      </div>
                      <div className="d-flex flex-column">
                        매입액
                        <span className="f-12">(제조사 → 본사)</span>
                      </div>

                      <div
                        className="sort_wrap"
                        onClick={() => handleProfitSort('D')}
                      >
                        <div className="up">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-up${currentProfitSort === 'Da' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                        <div className="down">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-down${currentProfitSort === 'Dd' ? '-red' : ''}.svg`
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
                        data-tooltip-content="납품액 – 매입액"
                      >
                        !
                      </div>
                      <div className="d-flex flex-column">
                        물류마진
                        <span className="f-12">(납품-매입)</span>
                      </div>

                      <div
                        className="sort_wrap"
                        onClick={() => handleProfitSort('E')}
                      >
                        <div className="up">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-up${currentProfitSort === 'Ea' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                        <div className="down">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-down${currentProfitSort === 'Ed' ? '-red' : ''}.svg`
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
                        data-tooltip-content="물류마진 / 본사물류납품액(2) * 100"
                      >
                        !
                      </div>
                      마진액
                      <div
                        className="sort_wrap"
                        onClick={() => handleProfitSort('F')}
                      >
                        <div className="up">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-up${currentProfitSort === 'Fa' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                        <div className="down">
                          <img
                            src={
                              process.env.PUBLIC_URL +
                              `/assets/icons/sort-down${currentProfitSort === 'Fd' ? '-red' : ''}.svg`
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {!getNewStatisticsHqProfit
                  ? Array.from({ length: latestTotalCount }).map((row) => (
                      <tr></tr>
                    ))
                  : getNewStatisticsHqProfit.list?.map((row, index) => {
                      const marginRate =
                        row.hqDeliveryAmount > 0
                          ? (
                              (row.logisticsMargin / row.hqDeliveryAmount) *
                              100
                            ).toFixed(1)
                          : '0.0';

                      return (
                        <tr key={row.franchiseId}>
                          <td className="text-center">
                            {row.contributionRank}
                          </td>
                          <td className="text-start">{row.franchiseName}</td>
                          <td className="text-end">
                            {(row.hqDeliveryAmount / 10000).toLocaleString()}
                          </td>
                          <td className="text-end">
                            {(
                              row.manufacturerPurchaseAmount / 10000
                            ).toLocaleString()}
                          </td>
                          <td className="text-end">
                            {(row.logisticsMargin / 10000).toLocaleString()}
                          </td>
                          <td className="text-end">{marginRate}%</td>
                          <td className="text-end">
                            <div className="d-flex flex-row align-items-center justify-content-end gap-10px">
                              {row.royaltyAccept === true && (
                                <span className="pill_status color-7 h-30px">
                                  연동
                                </span>
                              )}
                              {(row.royalty / 10000).toLocaleString()}
                            </div>
                          </td>
                          <td className="text-end">
                            {(row.totalHqProfit / 10000).toLocaleString()}
                          </td>
                        </tr>
                      );
                    })}

                <tr className="sum">
                  <td colSpan={2} className="f-bold text-center">
                    합계({getNewStatisticsHqProfit?.totalCount ?? 0}개점)
                  </td>
                  <td className="text-end">
                    {(
                      getNewStatisticsHqProfit?.list?.reduce(
                        (acc, cur) => acc + cur.hqDeliveryAmount,
                        0,
                      ) / 10000
                    ).toLocaleString()}
                  </td>
                  <td className="text-end">
                    {(
                      getNewStatisticsHqProfit?.list?.reduce(
                        (acc, cur) => acc + cur.manufacturerPurchaseAmount,
                        0,
                      ) / 10000
                    ).toLocaleString()}
                  </td>
                  <td className="text-end">
                    {(
                      getNewStatisticsHqProfit?.list?.reduce(
                        (acc, cur) => acc + cur.logisticsMargin,
                        0,
                      ) / 10000
                    ).toLocaleString()}
                  </td>
                  <td className="text-end">
                    {(() => {
                      const totalDelivery =
                        getNewStatisticsHqProfit?.list?.reduce(
                          (acc, cur) => acc + cur.hqDeliveryAmount,
                          0,
                        ) ?? 0;

                      const totalMargin =
                        getNewStatisticsHqProfit?.list?.reduce(
                          (acc, cur) => acc + cur.logisticsMargin,
                          0,
                        ) ?? 0;

                      return totalDelivery > 0
                        ? `${((totalMargin / totalDelivery) * 100).toFixed(1)}%`
                        : '0.0%';
                    })()}
                  </td>
                  <td className="text-end">
                    {(
                      getNewStatisticsHqProfit?.list?.reduce(
                        (acc, cur) => acc + cur.royalty,
                        0,
                      ) / 10000
                    ).toLocaleString()}
                  </td>
                  <td className="text-end f-bold">
                    {(
                      getNewStatisticsHqProfit?.list?.reduce(
                        (acc, cur) => acc + cur.totalHqProfit,
                        0,
                      ) / 10000
                    ).toLocaleString()}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default SecondList;
