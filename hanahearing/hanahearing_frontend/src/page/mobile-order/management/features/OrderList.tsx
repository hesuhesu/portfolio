import dayjs from 'dayjs';
import EmptyTr from '../../../../common/component/EmptyTr';
import DisplayNumber from '../../../../common/component/fields/number/DisplayNumber';
import { PaginationMain } from '../../../../common/component/pagination/PaginationMain';
import { useBase64 } from '../../../../common/hooks/useBase64';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import {
  GetOrdersFranchiseIdListApiForm,
  GetOrdersFranchiseIdListForm,
} from '../../interface/management';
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
  const handleOrderRegister = () => {
    goToNavigation('mobile/order/register', {}, false);
  };

  const handleDetail = (ordersId: number) => {
    goToNavigation(
      `mobile/order/management/detail/${encode(Number(searchParams?.franchiseId))}/${encode(ordersId)}`,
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
        </div>
        <div
          className="warning_box d-flex align-items-center mobile mb-20px"
          style={{ marginRight: '20px', left: '-20px' }}
        >
          <img
            src={process.env.PUBLIC_URL + '/assets/icons/img_pop01.svg'}
            alt=""
          />
          <span>3시 이후 주문 건의 경우 당일 출고가 어려울 수 있습니다.</span>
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

        {/* <div className="table_scroll mb-25px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '80px' }} />
              <col style={{ width: '8%' }} />
              <col style={{ width: '11%' }} />
              <col className="t-auto" />
              <col style={{ width: '120px' }} />
              <col style={{ width: '120px' }} />
              <col style={{ width: '240px' }} />
              <col style={{ width: '180px' }} />
              <col style={{ width: '180px' }} />
              <col style={{ width: '120px' }} />
            </colgroup>
            <thead>
              <tr>
                <th>No.</th>
                <th>지점명</th>
                <th>주문 코드</th>
                <th>상품명</th>
                <th>주문일</th>
                <th>수량</th>
                <th>금액</th>
                <th>고객명</th>
                <th>담당자</th>
                <th>상태</th>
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
                      <td className="text-end">
                        {item.purchaseTotalAmount ? (
                          <DisplayNumber value={item.purchaseTotalAmount} />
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
                      <td className="text-center">
                        {item.status === '1' ? (
                          <span className="pill_status color-1">주문완료</span>
                        ) : item.status === '2' ? (
                          <span className="pill_status color-3">입고완료</span>
                        ) : (
                          <span className="pill_status color-2">주문취소</span>
                        )}
                      </td>
                    </tr>
                  ),
                )
              ) : (
                <EmptyTr />
              )}
            </tbody>
          </table>
        </div> */}

        {/* 260102 모바일 테이블 레이아웃으로 변경 - 상단의 기존 테이블 혹시 몰라 일단 주석 처리 */}

        <div className="table_scroll mb-10px">
          <table className="table table-bordered my_table">
            <thead>
              <tr>
                <SortableTh
                  label="지점명"
                  sortKey="centerName"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="주문 코드"
                  sortKey="orderCode"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="상품명"
                  sortKey="orderProductSummary"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="주문일"
                  sortKey="ordersAt"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="수량"
                  sortKey="totalQuantity"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="금액"
                  sortKey="purchaseTotalAmount"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="고객명"
                  sortKey="customerName"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="담당자"
                  sortKey="managerName"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
                <SortableTh
                  label="상태"
                  sortKey="status"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                />
              </tr>
            </thead>
          </table>
        </div>

        <table className="table table-bordered my_table mw-unset my_mobile_table mb-25px">
          <colgroup>
            <col style={{ width: '33.3%' }} />
            <col />
          </colgroup>
          <tbody className="border-15n">
            {postOrdersFranchiseIdList?.findOrdersDataList?.length > 0 ? (
              postOrdersFranchiseIdList?.findOrdersDataList.map(
                (item, index) => (
                  <>
                    <tr>
                      <th>No.</th>
                      <td className="p-5px">
                        {(searchParams?.pageNo - 1) * 10 + index + 1}
                      </td>
                    </tr>
                    <tr>
                      <th>지점명</th>
                      <td className="p-5px">
                        {item.centerName ? item.centerName : '-'}
                      </td>
                    </tr>
                    <tr>
                      <th>주문 코드</th>
                      <td className="p-5px">
                        {item.orderCode ? item.orderCode : '-'}
                      </td>
                    </tr>
                    <tr>
                      <th>상품명</th>
                      <td className="p-5px">
                        {item.orderProductSummary
                          ? item.orderProductSummary
                          : '-'}
                      </td>
                    </tr>
                    <tr>
                      <th>주문일</th>
                      <td className="p-5px">
                        {item.ordersAt
                          ? dayjs(item.ordersAt).format('YYYY-MM-DD')
                          : '-'}
                      </td>
                    </tr>
                    <tr>
                      <th>수량</th>
                      <td className="p-5px">
                        {item.totalQuantity ? (
                          <DisplayNumber value={item.totalQuantity} />
                        ) : (
                          '-'
                        )}
                      </td>
                    </tr>
                    <tr>
                      <th>금액</th>
                      <td className="p-5px">
                        {item.purchaseTotalAmount ? (
                          <DisplayNumber value={item.purchaseTotalAmount} />
                        ) : (
                          '-'
                        )}
                      </td>
                    </tr>
                    <tr>
                      <th>고객명</th>
                      <td className="p-5px">
                        {item.customerNames ? item.customerNames : '-'}
                      </td>
                    </tr>
                    <tr>
                      <th>담당자</th>
                      <td className="p-5px">
                        {item.managerName ? item.managerName : '-'}
                      </td>
                    </tr>
                    <tr>
                      <th>상태</th>
                      <td className="p-5px">
                        {item.status === '1' ? (
                          <span className="pill_status color-1 h-30px">
                            주문완료
                          </span>
                        ) : item.status === '2' ? (
                          <span className="pill_status color-3 h-30px">
                            입고완료
                          </span>
                        ) : (
                          <span className="pill_status color-2 h-30px">
                            주문취소
                          </span>
                        )}
                      </td>
                    </tr>
                    <tr>
                      <th>
                        <span className="pill_status color-2 h-30px">
                          미확인
                        </span>
                      </th>
                      <td className="p-5px">{item.unviewedCount}</td>
                    </tr>
                    <tr>
                      <th>
                        <span className="pill_status color-1 h-30px">접수</span>
                      </th>
                      <td className="p-5px">{item.processedCount}</td>
                    </tr>
                    <tr>
                      <th>
                        <span className="pill_status color-7 h-30px">보류</span>
                      </th>
                      <td className="p-5px">{item.holdCount}</td>
                    </tr>
                    <tr>
                      <th>
                        <span className="pill_status color-3 h-30px">취소</span>
                      </th>
                      <td className="p-5px">{item.canceledCount}</td>
                    </tr>
                    <tr>
                      <th>상세보기</th>
                      <td className="p-5px">
                        <button
                          className="btn btn-light w-68px btn_xs px-0"
                          onClick={() => handleDetail(item.ordersId)}
                        >
                          상세보기
                        </button>
                      </td>
                    </tr>
                  </>
                ),
              )
            ) : (
              <EmptyTr />
            )}
          </tbody>
        </table>

        <div className="row mt-25px">
          <div className="col-4">
            {/* {useAuthority('EXCEL') && (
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
            )} */}
          </div>
          <PaginationMain
            totalCount={postOrdersFranchiseIdList?.totalSize | 0}
          />
          <div className="col-4 d-flex align-items-center justify-content-end">
            {/* <button
              className="btn btn-primary color-2 w-90px btn_md"
              onClick={handleOrderRegister}
            >
              주문 등록
            </button> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderList;
