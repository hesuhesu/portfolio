import dayjs from 'dayjs';
import { Dispatch, SetStateAction } from 'react';
import DisplayNumber from '../../../../../common/component/fields/number/DisplayNumber';
import { PaginationMain } from '../../../../../common/component/pagination/PaginationMain';
import useGoToNavigation from '../../../../../common/hooks/useGoNavigation';
import SortableTh from '../../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../../common/utils/listSort';
import {
  GetStatTurnoverMergedApiForm,
  GetStatTurnoverMergedForm,
} from '../../../interface/sales_revenue';

const List = ({
  searchParams,
  setSearchParams,
  data,
}: {
  searchParams: GetStatTurnoverMergedApiForm;
  setSearchParams: Dispatch<SetStateAction<GetStatTurnoverMergedApiForm>>;
  data: GetStatTurnoverMergedForm;
}) => {
  const { goToNavigation } = useGoToNavigation();

  const handleGoToList = () =>
    goToNavigation('statistics/sales_revenue/tab1', {}, false);

  const handleGoToRow = () =>
    goToNavigation(
      `statistics/sales_revenue/tab1/detail/row?startAt=${searchParams?.startAt}&endAt=${searchParams?.endAt}`,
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
            <div className="d-flex align-items-start justify-content-between">
              <h3 className="card_heading mb-20px">가맹점 매출입 현황</h3>
              <div
                className="btn-group my_align_btns"
                role="group"
                aria-label="Basic outlined"
              >
                <button type="button" className={`btn active`}>
                  <span className="align_btn_col"></span>
                </button>
                <button type="button" className={`btn`} onClick={handleGoToRow}>
                  <span className="align_btn_row"></span>
                </button>
              </div>
            </div>
            <div className="tab-content">
              <div>
                <div className="table_stats">
                  검색 결과 <span>{data?.total}</span>건
                </div>
                <div className="table_scroll mb-25px">
                  <table className="table table-bordered my_table">
                    <colgroup>
                      <col style={{ width: '180px' }} />
                      <col style={{ width: '180px' }} />
                      <col style={{ width: '180px' }} />
                      <col style={{ width: '180px' }} />
                      <col style={{ width: '600px' }} />
                      <col style={{ width: '300px' }} />
                    </colgroup>
                    <thead>
                      <tr>
                        <SortableTh
                          label="일자"
                          sortKey="occurredAt"
                          activeSortBy={searchParams.sortBy}
                          activeSortDir={searchParams.sortDir}
                          onSort={handleColumnSort}
                        />
                        <SortableTh
                          label="구분"
                          sortKey="type"
                          activeSortBy={searchParams.sortBy}
                          activeSortDir={searchParams.sortDir}
                          onSort={handleColumnSort}
                        />
                        <SortableTh
                          label="상세"
                          sortKey="details"
                          activeSortBy={searchParams.sortBy}
                          activeSortDir={searchParams.sortDir}
                          onSort={handleColumnSort}
                        />
                        <SortableTh
                          label="결제구분"
                          sortKey="paymentType"
                          activeSortBy={searchParams.sortBy}
                          activeSortDir={searchParams.sortDir}
                          onSort={handleColumnSort}
                        />
                        <th>내용</th>
                        <SortableTh
                          label="금액"
                          sortKey="totalAmount"
                          activeSortBy={searchParams.sortBy}
                          activeSortDir={searchParams.sortDir}
                          onSort={handleColumnSort}
                        />
                      </tr>
                    </thead>
                    <tbody>
                      {data?.dataList?.map((item) => (
                        <tr>
                          <td className="text-center">
                            {item.occurredAt
                              ? dayjs(item.occurredAt).format('YYYY.MM.DD')
                              : '-'}
                          </td>
                          <td className="text-center">
                            {item?.type === 1 ? (
                              <span className="pill_status h-30px color-1">
                                {item?.typeName}
                              </span>
                            ) : (
                              <span className="pill_status h-30px color-4">
                                {item?.typeName}
                              </span>
                            )}
                          </td>
                          <td className="text-center">{item.details}</td>
                          <td className="text-center">{item.paymentStatus}</td>
                          <td>{item.content}</td>
                          <td className="text-end">
                            <DisplayNumber value={item.totalAmount} />
                          </td>
                        </tr>
                      ))}
                      <tr className="sum">
                        <td></td>
                        <td className="text-center f-bold">매출 합계</td>
                        <td className="text-end f-bold">
                          <DisplayNumber value={data?.totalSaleAmount} />
                        </td>
                        <td className="text-center f-bold">매입 합계</td>
                        <td className="text-end f-bold">
                          <DisplayNumber value={data?.totalPurchaseAmount} />
                        </td>
                        <td></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="row mt-25px">
                  <div className="col-2">
                    <button
                      className="btn btn-light w-90px btn_md"
                      onClick={handleGoToList}
                    >
                      목록
                    </button>
                  </div>
                  <div className="col-8">
                    <PaginationMain totalCount={data?.total} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default List;
