import dayjs from 'dayjs';
import { PaginationMain } from '../../../../common/component/pagination/PaginationMain';
import {
  GetIncentiveApiForm,
  GetIncentiveForm,
  GetIncentiveFormItem,
} from '../interface';
import EmptyTr from '../../../../common/component/EmptyTr';
import DisplayNumber from '../../../../common/component/fields/number/DisplayNumber';
import { useBase64 } from '../../../../common/hooks/useBase64';
import SortableTh from '../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../common/utils/listSort';
import { Dispatch, SetStateAction } from 'react';

const List = ({
  data,
  searchParams,
  setSearchParams,
}: {
  data: GetIncentiveForm;
  searchParams: GetIncentiveApiForm;
  setSearchParams: Dispatch<SetStateAction<GetIncentiveApiForm>>;
}) => {
  const { encode } = useBase64();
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

  const handleOpenNewTab = (item: GetIncentiveFormItem) =>
    window.open(
      `order/management/detail/${encode(item.franchiseId)}/${encode(item.ordersId)}`,
      '_blank',
    );

  return (
    <>
      <div className="card mycard">
        <div className="card-body">
          <h3 className="card_heading mb-20px">인센티브목록</h3>
          <div className="table_stats">
            검색 결과 <span>{data?.totalCount ?? 0}</span>건
          </div>

          <div className="table_scroll mb-25px">
            <table className="table table-bordered my_table">
              <colgroup>
                <col style={{ width: '80px' }} />
                <col style={{ width: '130px' }} />
                <col style={{ width: '100px' }} />
                <col className="t-auto" style={{ width: '10%' }} />
                <col className="t-auto" style={{ width: '20%' }} />
                <col style={{ width: '180px' }} />
                <col style={{ width: '180px' }} />
                <col style={{ width: '120px' }} />
                <col style={{ width: '180px' }} />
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
                  />
                  <SortableTh
                    label="주문일"
                    sortKey="ordersAt"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                  />
                  <SortableTh
                    label="브랜드"
                    sortKey="platformName"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                  />
                  <SortableTh
                    label="상품명"
                    sortKey="productName"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                  />
                  <SortableTh
                    label="상품단가"
                    sortKey="newFranchisePrice"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                  />
                  <SortableTh
                    label="구입단가"
                    sortKey="purchaseUnitPrice"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                  />
                  <SortableTh
                    label="수량"
                    sortKey="quantity"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                  />
                  <SortableTh
                    label="인센티브"
                    sortKey="incentiveAmount"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                  />
                </tr>
              </thead>
              <tbody>
                {data?.list?.length > 0 ? (
                  data?.list?.map((item, index) => (
                    <tr
                      className="pointer"
                      onClick={() => handleOpenNewTab(item)}
                    >
                      <td className="text-center">
                        {(Number(searchParams?.pageNo) - 1) * 10 + index + 1}
                      </td>
                      <td className="text-center">
                        {item.centerName ? item.centerName : '-'}
                      </td>
                      <td className="text-center">
                        {item.ordersAt
                          ? dayjs(item.ordersAt).format('YYYY.MM.DD')
                          : '-'}
                      </td>
                      <td className="text-center">{item.platformName}</td>
                      <td className="text-center">{item.productName}</td>
                      <td className="text-end">
                        {item.purchaseUnitPrice ? (
                          <DisplayNumber value={item.purchaseUnitPrice} />
                        ) : (
                          '-'
                        )}
                      </td>
                      <td className="text-end">
                        {item.purchaseUnitPrice ? (
                          <DisplayNumber value={item.purchaseUnitPrice} />
                        ) : (
                          '-'
                        )}
                      </td>
                      <td className="text-end">
                        {item.quantity ? (
                          <DisplayNumber value={item.quantity} />
                        ) : (
                          '-'
                        )}
                      </td>
                      <td className="text-end">
                        {item.incentiveAmount ? (
                          <DisplayNumber value={item.incentiveAmount} />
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
            <div className="col-4"></div>
            <div className="col-4">
              <PaginationMain totalCount={data?.totalCount ?? 0} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default List;
