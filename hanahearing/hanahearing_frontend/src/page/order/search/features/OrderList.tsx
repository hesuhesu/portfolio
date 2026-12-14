import dayjs from 'dayjs';
import EmptyTr from '../../../../common/component/EmptyTr';
import DisplayNumber from '../../../../common/component/fields/number/DisplayNumber';
import { PaginationMain } from '../../../../common/component/pagination/PaginationMain';
import { useBase64 } from '../../../../common/hooks/useBase64';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import InputSelectUc from '../../../../common/component/fields/select/InputSelectUc';
import {
  GetOrdersFranchiseIdListApiForm,
  GetOrdersFranchiseIdListForm,
} from '../../interface/management';
import { useFormContext } from 'react-hook-form';
import SortableTh from '../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../common/utils/listSort';

const OrderList = ({
  postOrdersFranchiseIdList,
  searchParams,
  setSearchParams,
}: {
  searchParams: GetOrdersFranchiseIdListApiForm;
  setSearchParams: (
    updater: (
      prev: GetOrdersFranchiseIdListApiForm,
    ) => GetOrdersFranchiseIdListApiForm,
  ) => void;
  postOrdersFranchiseIdList: GetOrdersFranchiseIdListForm;
}) => {
  const { encode } = useBase64();
  const { goToNavigation } = useGoToNavigation();
  const { control } = useFormContext();

  const handleDetail = (ordersId: number) => {
    goToNavigation(
      `order/detail/search/${encode(Number(searchParams?.franchiseId))}/${encode(ordersId)}`,
      {},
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

  return (
    <div className="card mycard">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center">
          <h3 className="card_heading mb-20px">주문관리/처리 목록</h3>
          <div className="d-flex align-items-center">
            <InputSelectUc
              className="form-select w-110px"
              control={control}
              name={'limit'}
            >
              <option value="10">10줄</option>
              <option value="30">30줄</option>
              <option value="50">50줄</option>
              <option value="100">100줄</option>
            </InputSelectUc>
          </div>
        </div>
        <div className="table_stats">
          검색 결과 <span>{postOrdersFranchiseIdList?.totalSize}</span>건
        </div>

        <div className="table_scroll mb-25px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '80px' }} />
              <col style={{ width: '8%' }} />
              <col style={{ width: '11%' }} />
              <col className="t-auto" />
              <col style={{ width: '150px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '100px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <SortableTh
                  label="센터명"
                  sortKey="centerName"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="전화번호"
                  sortKey="franchiseTel"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="주요상품"
                  sortKey="orderProductSummary"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="주문일시"
                  sortKey="ordersAt"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="수량"
                  sortKey="totalQuantity"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="고객명"
                  sortKey="customerName"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="담당자"
                  sortKey="managerName"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <th className={'pd-0px'}>
                  <SortableTh
                    label={
                      <span className="pill_status color-2 h-30px m-auto">
                        미확인
                      </span>
                    }
                    titleText="미확인"
                    sortKey="unviewedCount"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    contentOnly
                  />
                </th>
                <th className={'pd-0px'}>
                  <SortableTh
                    label={
                      <span className="pill_status color-1 h-30px m-auto">
                        접수
                      </span>
                    }
                    titleText="접수"
                    sortKey="processedCount"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    contentOnly
                  />
                </th>
                <th className="pd-0px">
                  <SortableTh
                    label={
                      <span className="pill_status color-7 h-30px m-auto">
                        보류
                      </span>
                    }
                    titleText="보류"
                    sortKey="holdCount"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    contentOnly
                  />
                </th>
                <th className="pd-0px">
                  <SortableTh
                    label={
                      <span className="pill_status color-3 h-30px m-auto">
                        취소
                      </span>
                    }
                    titleText="취소"
                    sortKey="canceledCount"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    contentOnly
                  />
                </th>
              </tr>
            </thead>
            <tbody>
              {postOrdersFranchiseIdList?.findOrdersDataList?.length > 0 ? (
                postOrdersFranchiseIdList?.findOrdersDataList.map(
                  (item, index) => (
                    <tr
                      onClick={() => handleDetail(item.ordersId)}
                      style={{ cursor: 'pointer' }}
                    >
                      <td className="text-center">
                        {(searchParams?.pageNo - 1) * searchParams.limit +
                          index +
                          1}
                      </td>
                      <td className="text-center">
                        {item.centerName ? item.centerName : '-'}
                      </td>
                      <td className="text-center">
                        {item.franchiseTel ? item.franchiseTel : '-'}
                      </td>
                      <td className="text-center">
                        {item.orderProductSummary
                          ? item.orderProductSummary
                          : '-'}
                      </td>
                      <td className="text-center">
                        {item.ordersAt
                          ? dayjs(item.ordersAt).format('YYYY-MM-DD')
                          : '-'}
                      </td>
                      <td className="text-end">
                        {item.totalQuantity ? (
                          <DisplayNumber value={item.totalQuantity} />
                        ) : (
                          '-'
                        )}
                      </td>
                      <td className="text-center">
                        {item.customerNames ? item.customerNames : '-'}
                      </td>
                      <td className="text-center">
                        {item.managerName ? item.managerName : '-'}
                      </td>
                      <td className="text-center">{item.unviewedCount}</td>
                      <td className="text-center">{item.processedCount}</td>
                      <td className="text-center">{item.holdCount}</td>
                      <td className="text-center">{item.canceledCount}</td>
                    </tr>
                  ),
                )
              ) : (
                <EmptyTr />
              )}
            </tbody>
          </table>
        </div>

        <div className="row mt-25px">
          <div className="col-4"></div>
          <div className="col-4">
            <PaginationMain
              totalCount={postOrdersFranchiseIdList?.totalSize ?? 0}
              limit={searchParams?.limit ?? 10}
            />
          </div>
          <div className="col-4 d-flex align-items-center justify-content-end h-40px"></div>
        </div>
      </div>
    </div>
  );
};

export default OrderList;
