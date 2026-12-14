import EmptyTr from '../../../../../common/component/EmptyTr';
import DisplayNumber from '../../../../../common/component/fields/number/DisplayNumber';
import { PaginationMain } from '../../../../../common/component/pagination/PaginationMain';
import { GetDepositApiForm, GetDepositForm } from '../../../interface/deposit';
import { formattedYMDHMS } from '../../../../../common/utils/formatDay';
import SortableTh from '../../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../../common/utils/listSort';
import { Dispatch, SetStateAction, useState } from 'react';
import { usePostDepositRemarks } from '../../../hooks/usePostDepositRemarks';
import ExcelButton from '../../../../../common/component/button/ExcelButton';
import { useModal } from '../../../../../common/hooks/useModal';
import RefundDepositModal from './RefundDepositModal';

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
  const { mutate: postDepositRemarks } = usePostDepositRemarks();
  const [selectUserList, setSelectUserList] = useState<number[]>([]); // 🔸 선택된 userId 목록
  const [editedNotes, setEditedNotes] = useState<{ [key: number]: string }>({}); // 각 행의 비고 상태 관리

  const toggleSelectRow = (userId: number) => {
    setSelectUserList((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId],
    );
  };

  const toggleSelectAll = () => {
    if (!getDeposit?.data) return;
    const allIds = getDeposit.data.map((item) => item.depositTransactionId);
    const isAllSelected = allIds.every((id) => selectUserList.includes(id));
    setSelectUserList(isAllSelected ? [] : allIds);
  };

  const handleNoteChange = (userId: number, value: string) => {
    setEditedNotes((prev) => ({
      ...prev,
      [userId]: value,
    }));
  };

  const isAnyRowSelected = selectUserList.length > 0;

  const handleSubmit = () => {
    const remarksData = Object.keys(editedNotes).map((key) => ({
      depositTransactionId: parseInt(key),
      remarks: editedNotes[parseInt(key)],
    }));

    postDepositRemarks(remarksData);
    setSelectUserList([]);
    console.log(remarksData); // [{ "depositTransactionId": 0, "remarks": "string" }, ...]
  };

  const { handleModal } = useModal();
  const btnRefundDeposit = () => {
    handleModal({
      isOpen: true,
      title: '예치금 출금',
      type: '',
      contents: <RefundDepositModal />,
      modalSize: 'sm',
    });
  };

  const handleCheckboxChange = (
    userId: number,
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    if (e.target.checked) {
      setSelectUserList((prev) => [...prev, userId]);
    } else {
      setSelectUserList((prev) => prev.filter((id) => id !== userId));
    }
  };

  // tr 클릭 시, input 클릭 시 이를 막기 위해 stopPropagation 사용
  const handleRowClick = (userId: number, e: React.MouseEvent) => {
    // input 클릭 시에는 클릭 이벤트가 전파되지 않도록 방지
    if ((e.target as HTMLElement).tagName === 'INPUT') return;
    toggleSelectRow(userId);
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
                <col style={{ width: '60px' }} />
                <col style={{ width: '60px' }} />
                <col style={{ width: '200px' }} />
                <col style={{ width: '150px' }} />
                <col style={{ width: '300px' }} />
                <col style={{ width: '300px' }} />
                <col style={{ width: '10%' }} />
                <col style={{ width: '200px' }} />
                <col style={{ width: '10%' }} />
              </colgroup>
              <thead>
                <tr>
                  <th>
                    <input
                      className="form-check-input"
                      type="checkbox"
                      onChange={toggleSelectAll}
                      checked={
                        getDeposit?.data?.length > 0 &&
                        getDeposit.data.every((item) =>
                          selectUserList.includes(item.depositTransactionId),
                        )
                      }
                    />
                  </th>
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
                  <SortableTh
                    label="비고"
                    sortKey="remarks"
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
                    <tr
                      className={
                        selectUserList.includes(item.depositTransactionId)
                          ? 'grey'
                          : undefined
                      }
                      key={item.depositTransactionId}
                      onClick={(e) => {
                        handleRowClick(item.depositTransactionId, e);
                        if (item.type === 'SPEND') {
                          setSelectDepositId({
                            id: item.depositTransactionId,
                            type: item.type,
                          });
                        } else if (item.type === 'REFUND') {
                          setSelectDepositId({
                            id: item.refTablePk,
                            type: item.type,
                          });
                        } else {
                          setSelectDepositId();
                        }
                      }} // tr 클릭 시 동작
                      style={{ cursor: 'pointer' }}
                    >
                      <td className="text-center">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={selectUserList.includes(
                            item.depositTransactionId,
                          )}
                          onChange={(e) =>
                            handleCheckboxChange(item.depositTransactionId, e)
                          }
                        />
                      </td>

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
                      <td className="p-5px">
                        <input
                          type="text"
                          className="form-control"
                          value={
                            editedNotes[item.depositTransactionId] ??
                            item.remarks ??
                            ''
                          }
                          onChange={(e) =>
                            handleNoteChange(
                              item.depositTransactionId,
                              e.target.value,
                            )
                          }
                          disabled={
                            !selectUserList.includes(item.depositTransactionId)
                          }
                          onClick={(e) => e.stopPropagation()}
                        />
                      </td>
                    </tr>
                  ))
                ) : (
                  <EmptyTr />
                )}
                <tr className="sum">
                  <td colSpan={7} className="text-end f-semibold"></td>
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

          <div className="row mt-25px h-40px">
            <div className="col-2">
              <ExcelButton
                type="D"
                payload={{
                  ...searchParams,
                }}
                disable={getDeposit?.data?.length === 0}
              />
            </div>
            <div className="col-8">
              <PaginationMain totalCount={getDeposit?.total || 0} />
            </div>
            <div className="col-2 flex-center-end">
              {searchParams.type === 'CANCEL_DEPOSIT' && (
                <button
                  className="btn btn-primary color-1 w-100px btn_md"
                  onClick={btnRefundDeposit}
                >
                  예치금 출금
                </button>
              )}
              {isAnyRowSelected && (
                <button
                  className="btn btn-danger w-90px btn_md ml-5px"
                  onClick={handleSubmit}
                >
                  비고 등록
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AllList;
