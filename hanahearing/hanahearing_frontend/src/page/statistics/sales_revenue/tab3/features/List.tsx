import EmptyTr from '../../../../../common/component/EmptyTr';
import DisplayNumber from '../../../../../common/component/fields/number/DisplayNumber';
import { PaginationMain } from '../../../../../common/component/pagination/PaginationMain';
import {
  GetStatProfitApiForm,
  GetStatProfitForm,
} from '../../../interface/sales_revenue';
import { BarChart2 } from '../../chart/BarChart2';
import { BarChart3 } from '../../chart/BarChart3';
import { Dispatch, SetStateAction } from 'react';
import SortableTh from '../../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../../common/utils/listSort';

const List = ({
  data,
  tab,
  pageNo = 1,
  limit = 10,
  searchParams,
  setSearchParams,
}: {
  data: GetStatProfitForm;
  tab: string;
  pageNo?: number;
  limit?: number;
  searchParams: GetStatProfitApiForm;
  setSearchParams: Dispatch<SetStateAction<GetStatProfitApiForm>>;
}) => {
  const handleColumnSort = (key: string) => {
    const next = cycleListSortDir(
      searchParams.sortBy,
      searchParams.sortDir,
      key,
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
        <h3 className="card_heading mb-20px">가맹점 별 손익</h3>
        {data?.dataList?.length > 0 && tab === '1' && (
          <div className="sales_chart_wrap">
            <BarChart2 data={data} />
          </div>
        )}
        {data?.dataList?.length > 0 && tab === '2' && (
          <div className="sales_chart_wrap">
            <BarChart3 data={data} />
          </div>
        )}
        <div className="table_stats">
          검색 결과 <span>{data?.total ?? 0}</span>건
        </div>
        <div className="table_scroll mb-25px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '70px' }} />
              <col style={{ width: '259px' }} />
              <col style={{ width: '19.86%' }} />
              <col style={{ width: '19.86%' }} />
              <col style={{ width: '19.86%' }} />
              <col style={{ width: '19.86%' }} />
            </colgroup>
            <thead>
              <tr>
                <th>NO.</th>
                <SortableTh
                  label="가맹점"
                  sortKey="franchiseName"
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
                  className="text-end"
                />
                <SortableTh
                  label="매입(천원)"
                  sortKey="purchaseAmount"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-end"
                />
                <SortableTh
                  label="손익(천원)"
                  sortKey="profitAmount"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-end"
                />
                <SortableTh
                  label="손익율"
                  sortKey="profitRate"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-end"
                />
              </tr>
            </thead>
            <tbody>
              {data?.dataList?.length > 0 ? (
                data?.dataList?.map((item, index) => (
                  <tr key={index}>
                    <td className="text-center">
                      {(pageNo - 1) * limit + index + 1}
                    </td>
                    <td>{item.franchiseName}</td>
                    <td className="text-end">
                      {item.saleAmount != null ? (
                        <DisplayNumber
                          value={Math.trunc(item.saleAmount / 1000)}
                        />
                      ) : (
                        '-'
                      )}
                    </td>
                    <td className="text-end">
                      {item.purchaseAmount != null ? (
                        <DisplayNumber
                          value={Math.trunc(item.purchaseAmount / 1000)}
                        />
                      ) : (
                        '-'
                      )}
                    </td>
                    <td
                      className={`text-end ${item.profitAmount < 0 ? 'text-danger' : ''}`}
                    >
                      {item.profitAmount != null ? (
                        <DisplayNumber
                          value={Math.trunc(item.profitAmount / 1000)}
                        />
                      ) : (
                        '-'
                      )}
                    </td>
                    <td className="text-end">
                      {item.profitRate ? (
                        <DisplayNumber value={item.profitRate} />
                      ) : (
                        '-'
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <EmptyTr />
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
    </>
  );
};

export default List;
