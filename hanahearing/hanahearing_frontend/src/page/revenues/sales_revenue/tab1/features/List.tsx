import dayjs from 'dayjs';
import { Dispatch, SetStateAction } from 'react';
import { useAtomValue } from 'jotai';
import { jwtInfo } from '../../../../../common/state';
import DisplayNumber from '../../../../../common/component/fields/number/DisplayNumber';
import { PaginationMain } from '../../../../../common/component/pagination/PaginationMain';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import EmptyTr from '../../../../../common/component/EmptyTr';
import SortableTh from '../../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../../common/utils/listSort';
import { BarChart } from '../../chart/BarChart';
import {
  GetStatTurnoverApiForm,
  GetStatTurnoverForm,
  GetStatTurnoverFormItem,
} from '../../../../statistics/interface/sales_revenue';
import { getFranchiseRevenueOverviewTitle } from '../../../../../common/utils/revenueLabel';

const List = ({
  data,
  searchParams,
  setSearchParams,
}: {
  data: GetStatTurnoverForm;
  searchParams: GetStatTurnoverApiForm;
  setSearchParams: Dispatch<SetStateAction<GetStatTurnoverApiForm>>;
}) => {
  const { goToNavigation } = useGoToNavigation();
  const jwt = useAtomValue(jwtInfo);
  const isStaffRole = jwt?.role === '3';

  const handleDetail = (item: GetStatTurnoverFormItem) =>
    goToNavigation(
      `revenues/sales_revenue/tab1/detail/col?franchiseId=${item.franchiseId}&startAt=${dayjs(item.month).startOf('month').format('YYYY-MM-DD')}&endAt=${dayjs(item.month).endOf('month').format('YYYY-MM-DD')}`,
      {},
      false,
    );

  const handleColumnSort = (sortKey: string) => {
    const next = cycleListSortDir(
      searchParams.sortBy,
      searchParams.sortDir,
      sortKey,
    );
    setSearchParams((prev) => ({
      ...prev,
      sortBy: next.sortBy,
      sortDir: next.sortDir,
      pageNo: 1,
    }));
  };

  return (
    <>
      <div className="tab-content">
        <div className="card mycard">
          <div className="card-body">
            <h3 className="card_heading mb-20px">
              {getFranchiseRevenueOverviewTitle(jwt?.role)}
            </h3>
            {data?.dataList?.length > 0 && (
              <div className="sales_chart_wrap">
                <BarChart
                  data={data?.dataList}
                  hidePurchaseAndProfit={isStaffRole}
                />
              </div>
            )}
            <div className="table_stats">
              검색 결과 <span>{data?.total}</span>건
            </div>
            <div className="table_scroll mb-25px">
              <table className="table table-bordered my_table">
                <colgroup>
                  <col style={{ width: '150px' }} />
                  <col style={{ width: isStaffRole ? '1450px' : '483px' }} />
                  {!isStaffRole && <col style={{ width: '483px' }} />}
                  {!isStaffRole && <col style={{ width: '483px' }} />}
                </colgroup>
                <thead>
                  <tr>
                    <SortableTh
                      label="월"
                      sortKey="month"
                      activeSortBy={searchParams.sortBy}
                      activeSortDir={searchParams.sortDir}
                      onSort={handleColumnSort}
                    />
                    <SortableTh
                      label="매출(천원)"
                      sortKey="saleAmount"
                      activeSortBy={searchParams.sortBy}
                      activeSortDir={searchParams.sortDir}
                      onSort={handleColumnSort}
                    />
                    {!isStaffRole && (
                      <SortableTh
                        label="매입(천원)"
                        sortKey="purchaseAmount"
                        activeSortBy={searchParams.sortBy}
                        activeSortDir={searchParams.sortDir}
                        onSort={handleColumnSort}
                      />
                    )}
                    {!isStaffRole && (
                      <SortableTh
                        label="영업손익(천원)"
                        sortKey="profitAmount"
                        activeSortBy={searchParams.sortBy}
                        activeSortDir={searchParams.sortDir}
                        onSort={handleColumnSort}
                      />
                    )}
                  </tr>
                </thead>
                <tbody>
                  {data?.dataList?.length > 0 ? (
                    data?.dataList?.map((item) => (
                      <tr
                        className="pointer"
                        onClick={() => handleDetail(item)}
                      >
                        <td className="text-center">
                          {item.month
                            ? dayjs(item.month).format('YYYY.MM')
                            : '-'}
                        </td>
                        <td className="text-end">
                          <DisplayNumber value={item.saleAmount} />
                        </td>
                        {!isStaffRole && (
                          <td className="text-end">
                            <DisplayNumber value={item.purchaseAmount} />
                          </td>
                        )}
                        {!isStaffRole && (
                          <td className="text-end">
                            <DisplayNumber value={item.profitAmount} />
                          </td>
                        )}
                      </tr>
                    ))
                  ) : (
                    <EmptyTr colSpan={isStaffRole ? 2 : 4} />
                  )}
                </tbody>
              </table>
            </div>
            <div className="row mt-25px">
              <div className="col-12">
                <PaginationMain totalCount={data?.total ?? 0} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default List;
