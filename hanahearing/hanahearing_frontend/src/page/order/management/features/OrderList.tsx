import dayjs from 'dayjs';
import ExcelButton from '../../../../common/component/button/ExcelButton';
import EmptyTr from '../../../../common/component/EmptyTr';
import DisplayNumber from '../../../../common/component/fields/number/DisplayNumber';
import { PaginationMain } from '../../../../common/component/pagination/PaginationMain';
import { useAuthority } from '../../../../common/hooks/useAuthority';
import { useBase64 } from '../../../../common/hooks/useBase64';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import {
  GetOrdersFranchiseIdListApiForm,
  GetOrdersFranchiseIdListForm,
} from '../../interface/management';
import { jwtInfo } from '../../../../common/state';
import { useAtomValue } from 'jotai';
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
  const jwt = useAtomValue(jwtInfo);
  const { encode } = useBase64();
  const { goToNavigation } = useGoToNavigation();
  const handleOrderRegister = () => {
    goToNavigation('order/register', {}, false);
  };

  const handleDetail = (ordersId: number) => {
    goToNavigation(
      `order/management/detail/${encode(Number(searchParams?.franchiseId))}/${encode(ordersId)}`,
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
          <h3 className="card_heading mb-20px">주문 목록</h3>
          <div
            className="warning_box d-flex align-items-center"
            style={{ marginRight: '20px', left: '-20px' }}
          >
            <img
              src={process.env.PUBLIC_URL + '/assets/icons/img_pop01.svg'}
              alt=""
            />
            <span>3시 이후 주문 건의 경우 당일 출고가 어려울 수 있습니다.</span>
          </div>
        </div>
        <div className="table_stats">
          검색 결과 <span>{postOrdersFranchiseIdList?.totalSize}</span>건
        </div>

        {/* <GenericTable
          columns={[
            {
              key: 'no',
              title: 'No.',
              width: '5%',
              className: 'text-center',
              onCellClick: () => console.log('No clicked'),
            },
            { key: 'centerName', title: '지점명', width: '24%' },
            {
              key: 'createdAt',
              title: '주문 일시',
              width: '23.5%',
              className: 'text-center',
              render: (val) => formattedYMDHMS(val),
            },
            {
              key: 'customerName',
              title: '고객명',
              width: '15.9%',
              className: 'text-center',
            },
            {
              key: 'managerName',
              title: '담당자',
              width: '15.9%',
              className: 'text-center',
            },
            {
              key: 'status',
              title: '상태',
              className: 'text-center',
              render: (val) =>
                val === '1' ? (
                  <span className="pill_status color-1">주문완료</span>
                ) : val === '2' ? (
                  <span className="pill_status color-3">입고완료</span>
                ) : (
                  <span className="pill_status color-2">주문취소</span>
                ),
            },
          ]}
          data={postOrdersFranchiseIdList?.findOrdersDataList?.map(
            (item, index) => ({
              ...item,
              no: (searchParams?.pageNo - 1) * 10 + index + 1,
            }),
          )}
          onRowClick={(row) => handleDetail(row.ordersId)}
          checkbox={true}
          filtering={true}
          sorting={true}
          setSelectedRows={setSelect}
        /> */}

        <div className="table_scroll mb-25px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '80px' }} />
              <col style={{ width: '8%' }} />
              <col style={{ width: '11%' }} />
              <col className="t-auto" />
              <col style={{ width: '120px' }} />
              <col style={{ width: '50px' }} />
              {jwt?.role !== '3' && <col style={{ width: '100px' }} />}
              <col style={{ width: '100px' }} />
              <col style={{ width: '100px' }} />
              {/* <col style={{ width: '15.9%' }} /> */}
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
                  label="지점명"
                  sortKey="centerName"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="주문 코드"
                  sortKey="orderCode"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="상품명"
                  sortKey="orderProductSummary"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="주문일"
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
                {jwt?.role !== '3' && (
                  <SortableTh
                    label="금액"
                    sortKey="purchaseTotalAmount"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                )}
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
                <SortableTh
                  label="상태"
                  sortKey="status"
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
                        {(searchParams?.pageNo - 1) * 10 + index + 1}
                      </td>
                      <td className="text-center">
                        {item.centerName ? item.centerName : '-'}
                      </td>
                      <td className="text-center">
                        {item.orderCode ? item.orderCode : '-'}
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
                      {jwt?.role !== '3' && (
                        <td className="text-end">
                          {item.purchaseTotalAmount ? (
                            <DisplayNumber value={item.purchaseTotalAmount} />
                          ) : (
                            '-'
                          )}
                        </td>
                      )}
                      <td className="text-center">
                        {item.customerNames ? item.customerNames : '-'}
                      </td>
                      <td className="text-center">
                        {item.managerName ? item.managerName : '-'}
                      </td>
                      <td className="text-center">
                        {item.status === '1' ? (
                          <span className="pill_status color-1">주문완료</span>
                        ) : item.status === '2' ? (
                          <span className="pill_status color-3">입고완료</span>
                        ) : (
                          <span className="pill_status color-2">주문취소</span>
                        )}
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
          <div className="col-4">
            {useAuthority('EXCEL') && (
              <ExcelButton
                type="O"
                payload={{
                  ...searchParams,
                  excel: true,
                  limit: '10',
                  pageNo: String(searchParams?.pageNo),
                }}
                disable={
                  postOrdersFranchiseIdList?.findOrdersDataList?.length === 0
                }
              />
            )}
          </div>
          <div className="col-4">
            <PaginationMain
              totalCount={postOrdersFranchiseIdList?.totalSize | 0}
            />
          </div>
          <div className="col-4 d-flex align-items-center justify-content-end">
            <button
              className="btn btn-primary color-2 w-90px btn_md"
              onClick={handleOrderRegister}
            >
              주문 등록
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderList;
