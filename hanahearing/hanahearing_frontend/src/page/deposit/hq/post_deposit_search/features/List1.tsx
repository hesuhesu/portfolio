import ExcelButton from '../../../../../common/component/button/ExcelButton';
import EmptyTr from '../../../../../common/component/EmptyTr';
import DisplayNumber from '../../../../../common/component/fields/number/DisplayNumber';
import { PaginationMain } from '../../../../../common/component/pagination/PaginationMain';
import {
  GetPostpaidFranchiseIdApiForm,
  GetPostpaidFranchiseIdForm,
} from '../../../interface/post_deposit';
import SortableTh from '../../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../../common/utils/listSort';
import { Dispatch, SetStateAction } from 'react';

const List1 = ({
  getPostpaidFranchiseId,
  searchParams,
  setSearchParams,
  postDepositId,
  setPostDepositId,
}: {
  searchParams: GetPostpaidFranchiseIdApiForm;
  setSearchParams: Dispatch<SetStateAction<GetPostpaidFranchiseIdApiForm>>;
  getPostpaidFranchiseId: GetPostpaidFranchiseIdForm;
  postDepositId: number | null;
  setPostDepositId: (value: number) => void;
}) => {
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
  const totalAmount = getPostpaidFranchiseId?.list?.reduce(
    (sum, item) => sum + item.amount,
    0,
  );

  return (
    <div className="card mycard mb-20px">
      <div className="card-body">
        <div className="table_stats">
          검색 결과 <span>{getPostpaidFranchiseId?.totalCount ?? 0}</span>건
        </div>

        <div className="table_scroll mb-25px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '80px' }} />
              <col style={{ width: '190px' }} />
              <col style={{ width: '80px' }} />
              <col style={{ width: '130px' }} />
              <col className="t-auto" />
              <col style={{ width: '110px' }} />
              <col style={{ width: '150px' }} />
              <col style={{ width: '110px' }} />
              <col style={{ width: '80px' }} />
              <col style={{ width: '200px' }} />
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
                  label="구분"
                  sortKey="typeName"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="브랜드"
                  sortKey="brand"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="내용"
                  sortKey="content"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="수량"
                  sortKey="quantity"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="금액"
                  sortKey="amount"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="일자"
                  sortKey="invoiceDate"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="발행"
                  sortKey="issuedFlag"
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
                <SortableTh
                  label="상태"
                  sortKey="paidFlag"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
              </tr>
            </thead>
            <tbody>
              {getPostpaidFranchiseId?.list?.length > 0 ? (
                getPostpaidFranchiseId?.list?.map((item, index) => (
                  <tr
                    key={item.hqInvoiceId}
                    onClick={() => setPostDepositId(item.hqInvoiceId)}
                    className={
                      postDepositId === item.hqInvoiceId
                        ? 'grey'
                        : '' + 'pointer'
                    }
                  >
                    <td className="text-center">
                      {(searchParams?.pageNo - 1) * 10 + index + 1}
                    </td>
                    <td className="text-center">
                      {item?.centerName ? item?.centerName : '-'}
                    </td>
                    <td className="text-center">
                      {item.typeName ? item.typeName : '-'}
                    </td>
                    <td className="text-center">
                      {item?.brand ? item?.brand : '-'}
                    </td>
                    <td className="text-center">
                      {item?.content ? item?.content : '-'}
                    </td>
                    <td className="text-center">
                      {item?.quantity ? item?.quantity : '-'}
                    </td>
                    <td className="text-end">
                      {item.amount ? (
                        <DisplayNumber value={item.amount} />
                      ) : (
                        '-'
                      )}
                    </td>
                    <td className="text-center">
                      {item.invoiceDate ? item.invoiceDate : '-'}
                    </td>
                    <td className="text-center">
                      {item.issuedFlag ? '발행' : '미발행'}
                    </td>
                    <td className="text-center">
                      {item.remark ? item.remark : '-'}
                    </td>
                    <td className="text-center">
                      {item.paidFlag === true
                        ? '결제완료'
                        : item.paidFlag === false
                          ? '미수금'
                          : ''}
                    </td>
                  </tr>
                ))
              ) : (
                <EmptyTr />
              )}
              <tr className="sum">
                <td colSpan={9} className="text-center f-semibold"></td>
                <td className="text-center f-semibold">기간 내 미수금</td>
                <td className="text-end f-medium">
                  <DisplayNumber
                    value={getPostpaidFranchiseId?.totalAmount || 0}
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="row mt-25px">
          <div className="col-2 pe-0">
            <ExcelButton
              type="PD"
              payload={{
                ...searchParams,
              }}
              disable={getPostpaidFranchiseId?.list?.length === 0}
            />
          </div>
          <div className="col-8 px-0">
            <PaginationMain
              totalCount={getPostpaidFranchiseId?.totalCount || 0}
            />
          </div>
          <div className="col-2 ps-0"></div>
        </div>
      </div>
    </div>
  );
};

export default List1;
