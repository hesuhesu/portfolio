import { useLocation } from 'react-router-dom';
import EmptyTr from '../../../../common/component/EmptyTr';
import { PaginationMain } from '../../../../common/component/pagination/PaginationMain';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import {
  GetIncomingApiForm,
  GetIncomingForm,
} from '../../interface/management';
import SortableTh from '../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../common/utils/listSort';

const IncomingList = ({
  getIncoming,
  searchParams,
  setSearchParams,
}: {
  getIncoming: GetIncomingForm;
  searchParams: GetIncomingApiForm;
  setSearchParams: (
    updater: (prev: GetIncomingApiForm) => GetIncomingApiForm,
  ) => void;
}) => {
  const location = useLocation();
  const { goToNavigation } = useGoToNavigation();

  const handleNavigationIncoming = (incomingId: number) => {
    goToNavigation(
      `incoming/detail_hq/${incomingId}`,
      {
        franchiseId: searchParams.franchiseId,
        searchQuery: location.search,
      },
      false,
    );
  };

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

  const handleIncomingRegister = () => {
    goToNavigation(
      'incoming/register_hq',
      { franchiseId: searchParams.franchiseId },
      false,
    );
  };

  return (
    <div className="card mycard">
      <div className="card-body">
        <h3 className="card_heading mb-20px">입고조회 목록</h3>
        <div className="table_stats">
          검색 결과 <span>{getIncoming?.totalCount}</span>건
        </div>

        <div className="table_scroll mb-25px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '80px' }} />
              <col style={{ width: '250px' }} />
              <col style={{ width: '250px' }} />
              <col style={{ width: 'auto' }} />
              <col style={{ width: '140px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '250px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <SortableTh
                  label="입고번호"
                  sortKey="incomingCode"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="주문번호"
                  sortKey="orderCode"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="상품명"
                  sortKey="productSummary"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="입고일"
                  sortKey="incomingDate"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="담당자"
                  sortKey="charge"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="비고"
                  sortKey="remark"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
              </tr>
            </thead>
            <tbody>
              {getIncoming?.list?.length > 0 ? (
                getIncoming?.list?.map((item, index) => {
                  const hasNoOrder =
                    item.orderCode == null ||
                    String(item.orderCode).trim() === '';
                  return (
                    <tr
                      key={item.incomingId}
                      onClick={() => handleNavigationIncoming(item.incomingId)}
                      className={
                        hasNoOrder ? 'incoming-row-no-order' : undefined
                      }
                      style={{ cursor: 'pointer' }}
                    >
                      <td className="text-center">
                        {index + 1 + (searchParams.pageNo - 1) * 10}
                      </td>
                      <td className="text-center">{item.incomingCode}​</td>
                      <td className="text-center">{item.orderCode}</td>
                      <td className="text-center">{item.productSummary}</td>
                      <td className="text-center">{item.incomingDate}</td>
                      <td className="text-center">{item.charge}</td>
                      <td className="text-center">{item.remark}</td>
                    </tr>
                  );
                })
              ) : (
                <EmptyTr />
              )}
            </tbody>
          </table>
        </div>

        <div className="row mt-25px">
          <div className="col-2"></div>
          <div className="col-8">
            <PaginationMain totalCount={getIncoming?.totalCount} />
          </div>
          <div className="col-2 d-flex align-items-center justify-content-end">
            <button
              type="button"
              className="btn btn-primary text-white w-90px btn_md"
              onClick={handleIncomingRegister}
            >
              입고등록
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IncomingList;
