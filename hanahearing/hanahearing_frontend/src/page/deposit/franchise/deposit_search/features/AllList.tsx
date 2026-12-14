import EmptyTr from '../../../../../common/component/EmptyTr';
import DisplayNumber from '../../../../../common/component/fields/number/DisplayNumber';
import { PaginationMain } from '../../../../../common/component/pagination/PaginationMain';
import { GetDepositApiForm, GetDepositForm } from '../../../interface/deposit';
import { formattedYMDHMS } from '../../../../../common/utils/formatDay';
import { useAuthority } from '../../../../../common/hooks/useAuthority';
import ExcelButton from '../../../../../common/component/button/ExcelButton';
import SortableTh from '../../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../../common/utils/listSort';
import { Dispatch, SetStateAction } from 'react';

const AllList = ({
  getDeposit,
  searchParams,
  setSearchParams,
  selectDepositId,
  setSelectDepositId,
}: {
  getDeposit: GetDepositForm;
  searchParams: GetDepositApiForm;
  setSearchParams: Dispatch<SetStateAction<GetDepositApiForm>>;
  selectDepositId: number | null;
  setSelectDepositId: (data?: { id: number; type: string }) => any;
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
      page: 1,
    }));
  };
  return (
    <>
      <div className="card mycard mb-20px">
        <div className="card-body">
          <div className="table_stats">
            검색 결과 <span>{getDeposit?.total}</span>건
          </div>

          <div className="table_scroll mb-25px">
            <table className="table table-bordered my_table">
              <colgroup>
                <col style={{ width: '5%' }} />
                <col style={{ width: '200px' }} />
                <col style={{ width: '150px' }} />
                <col style={{ width: '300px' }} />
                <col style={{ width: '300px' }} />
                <col style={{ width: '15%' }} />
                <col style={{ width: '305px' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>No.</th>
                  <SortableTh
                    label="센터명"
                    sortKey="franchiseName"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                  <SortableTh
                    label="구분"
                    sortKey="type"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                  <SortableTh
                    label="금액(원)"
                    sortKey="amount"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                  <SortableTh
                    label="잔액(원)"
                    sortKey="balance"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                  <SortableTh
                    label="이름"
                    sortKey="name"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                  <SortableTh
                    label="일자"
                    sortKey="occurredAt"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                </tr>
              </thead>
              <tbody>
                {getDeposit?.data?.length > 0 ? (
                  getDeposit?.data?.map((item, index) => (
                    // <tr className={item == 0 ? 'grey' : ''}>
                    <tr
                      className={`${
                        (item.type === 'SPEND' &&
                          selectDepositId === item.depositTransactionId) ||
                        (item.type === 'REFUND' &&
                          selectDepositId === item.refTablePk)
                          ? 'grey'
                          : ''
                      } ${item.type === 'SPEND' || item.type === 'REFUND' ? 'pointer' : ''}`}
                      onClick={() => {
                        if (item.type === 'SPEND') {
                          setSelectDepositId({
                            id: item.depositTransactionId,
                            type: item.type,
                          });
                        }

                        if (item.type === 'REFUND') {
                          setSelectDepositId({
                            id: item.refTablePk,
                            type: item.type,
                          });
                        }
                      }}
                    >
                      <td className="text-center">
                        {(searchParams?.page - 1) * 10 + index + 1}
                      </td>
                      <td className="text-center">{item.franchiseName}</td>
                      <td className="text-center">
                        {item.type === 'DEPOSIT' ? (
                          <span className="pill_status color-1">입금</span>
                        ) : item.type === 'SPEND' ? (
                          <span className="pill_status color-4">결제</span>
                        ) : item.type === 'CANCEL_DEPOSIT' ? (
                          <span className="pill_status color-3">입금취소</span>
                        ) : item.type === 'REFUND' ? (
                          <span className="pill_status color-2">환불</span>
                        ) : (
                          ''
                        )}
                      </td>
                      <td className="text-end">
                        <DisplayNumber value={item.amount} />
                      </td>
                      <td className="text-end">
                        <DisplayNumber value={item.balance} />
                      </td>
                      <td className="text-center">{item.name}</td>
                      <td className="text-center">
                        {formattedYMDHMS(item.occurredAt)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <EmptyTr />
                )}
                <tr className="sum">
                  <td colSpan={5} className="text-end f-semibold"></td>
                  <td className="text-center f-semibold">총 합계</td>
                  <td className="text-end f-medium">
                    {getDeposit?.sum ? (
                      <DisplayNumber value={getDeposit?.sum || 0} />
                    ) : (
                      '-'
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="row mt-25px">
            <div className="col-4">
              {useAuthority('EXCEL') && (
                <ExcelButton
                  type="D"
                  payload={{
                    ...searchParams,
                  }}
                  disable={getDeposit?.data?.length === 0}
                />
              )}
            </div>

            <div className="col-4">
              <PaginationMain totalCount={getDeposit?.total || 0} />
            </div>
            <div className="col-4"></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AllList;
