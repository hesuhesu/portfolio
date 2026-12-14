import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import EmptyTr from '../../../../../common/component/EmptyTr';
import DisplayNumber from '../../../../../common/component/fields/number/DisplayNumber';
import { PaginationMain } from '../../../../../common/component/pagination/PaginationMain';
import { useModal } from '../../../../../common/hooks/useModal';
import PaymentModal from '../../../mod/PaymentModal';
import {
  GetPostpaidFranchiseIdApiForm,
  GetPostpaidFranchiseIdForm,
  GetPostpaidFranchiseIdFormItem,
} from '../../../interface/post_deposit';
import ExcelButton from '../../../../../common/component/button/ExcelButton';
import { useAuthority } from '../../../../../common/hooks/useAuthority';
import SortableTh from '../../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../../common/utils/listSort';

const List1 = ({
  getPostpaidFranchiseId,
  searchParams,
  setSearchParams,
  postDepositId,
  setPostDepositId,
  selectedIds,
  setSelectedIds,
}: {
  searchParams: GetPostpaidFranchiseIdApiForm;
  setSearchParams: Dispatch<SetStateAction<GetPostpaidFranchiseIdApiForm>>;
  getPostpaidFranchiseId: GetPostpaidFranchiseIdForm;
  postDepositId: GetPostpaidFranchiseIdFormItem | null;
  setPostDepositId: (value: GetPostpaidFranchiseIdFormItem) => void;
  selectedIds: GetPostpaidFranchiseIdFormItem[];
  setSelectedIds: React.Dispatch<
    React.SetStateAction<GetPostpaidFranchiseIdFormItem[]>
  >;
}) => {
  const { handleModal } = useModal();
  const [isAllSelected, setIsAllSelected] = useState<boolean>(false);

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

  const totalAmount2 = selectedIds?.reduce(
    (sum, item) =>
      sum +
      (!item.amount
        ? 0
        : Math.abs(item.amount) *
          (item.quantity < 0 || item.amount < 0 ? -1 : 1)),
    0,
  );

  const handlePostDepositIdDetail = (
    postpaid: GetPostpaidFranchiseIdFormItem,
  ) => {
    setPostDepositId(postpaid);
    if (!postpaid.payAvailableFlag) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '해당 내역은 본부 확인 후 납부할 수 있는 내역입니다.',
        type: 'error',
      });

      return;
    }
    handleCheckboxChange(postpaid);
  };

  const handlePostDepositPayment = () => {
    if (selectedIds?.length === 0) {
      handleModal({
        isOpen: true,
        title: '오류',
        contents: '결제할 항목을 선택해 주세요!',
        type: 'error',
      });
      return;
    }

    handleModal({
      isOpen: true,
      noHeader: true,
      className: 'modal_payment',
      contents: (
        <PaymentModal
          franchiseId={searchParams?.franchiseId ?? 0}
          totalPrice={totalAmount2}
          orderList={selectedIds}
        />
      ),
      type: '',
    });
  };

  const handleCheckboxChange = (postpaid: GetPostpaidFranchiseIdFormItem) => {
    setSelectedIds((prev) =>
      prev.includes(postpaid)
        ? prev.filter((id) => id !== postpaid)
        : [...prev, postpaid],
    );
  };

  const handleAllCheckboxChange = () => {
    if (!isAllSelected) {
      const allItems = getPostpaidFranchiseId?.list || [];

      if (allItems.some((item) => !item.payAvailableFlag)) {
        handleModal({
          isOpen: true,
          title: '오류',
          contents: '본부 확인 후 납부할 수 있는 내역이 포함되어 있습니다.',
          type: 'error',
        });

        return;
      }

      setSelectedIds(allItems);
    } else {
      setSelectedIds([]);
    }
    setIsAllSelected(!isAllSelected);
  };

  useEffect(() => {
    const allItems = getPostpaidFranchiseId?.list || [];
    setIsAllSelected(
      allItems.length > 0 &&
        allItems.every((item) => selectedIds.includes(item)),
    );
  }, [selectedIds, getPostpaidFranchiseId?.list]);

  useEffect(() => {
    setSelectedIds([]);
    setIsAllSelected(false);
  }, [searchParams?.isActive]);

  return (
    <div className="card mycard mb-20px">
      <div className="card-body">
        <div className="table_stats">
          검색 결과 <span>{getPostpaidFranchiseId?.totalCount ?? 0}</span>건
        </div>

        <div className="table_scroll mb-25px">
          <table className="table table-bordered my_table">
            <colgroup>
              <col style={{ width: '60px' }} />
              <col style={{ width: '80px' }} />
              <col style={{ width: '190px' }} />
              <col style={{ width: '80px' }} />
              <col style={{ width: '130px' }} />
              <col className="t-auto" />
              <col style={{ width: '110px' }} />
              <col style={{ width: '150px' }} />
              <col style={{ width: '110px' }} />
              <col style={{ width: '80px' }} />
              <col style={{ width: '185.67px' }} />
              <col style={{ width: '100px' }} />
            </colgroup>
            <thead>
              <tr>
                <th className="text-center">
                  <input
                    type="checkbox"
                    checked={isAllSelected}
                    onChange={handleAllCheckboxChange}
                  />
                </th>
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
                    onClick={() => {
                      handlePostDepositIdDetail(item);
                    }}
                    className={
                      !item.payAvailableFlag
                        ? postDepositId?.hqInvoiceId === item.hqInvoiceId
                          ? `selected_unavailable`
                          : 'unavailable pointer'
                        : postDepositId?.hqInvoiceId === item.hqInvoiceId
                          ? `grey`
                          : '' + 'pointer'
                    }
                  >
                    <td
                      className="text-center"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <input
                        type="checkbox"
                        checked={selectedIds
                          .map((el) => el.hqInvoiceId)
                          .includes(item.hqInvoiceId)}
                        onChange={() => handlePostDepositIdDetail(item)}
                      />
                    </td>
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
                      {item.quantity ? (
                        <DisplayNumber value={item.quantity} />
                      ) : (
                        '-'
                      )}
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
              {selectedIds?.length === 0 ? (
                <tr className="sum">
                  <td colSpan={10} className="text-center f-semibold"></td>
                  <td className="text-center f-semibold">기간 내 미수금</td>
                  <td className="text-end f-medium">
                    <DisplayNumber
                      value={getPostpaidFranchiseId?.totalAmount || 0}
                    />
                  </td>
                </tr>
              ) : (
                <tr className="sum">
                  <td colSpan={10} className="text-center f-semibold"></td>
                  <td className="text-center f-semibold">선택된 총 미수금</td>
                  <td className="text-end f-medium">
                    <DisplayNumber value={totalAmount2} />
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="row mt-25px">
          <div className="col-2 pe-0">
            {useAuthority('EXCEL') && (
              <ExcelButton
                type="PD"
                payload={{
                  ...searchParams,
                }}
                disable={getPostpaidFranchiseId?.list?.length === 0}
              />
            )}
          </div>
          <div className="col-8 px-0">
            <PaginationMain
              totalCount={getPostpaidFranchiseId?.totalCount || 0}
            />
          </div>
          <div className="col-2 flex-center-end">
            <button
              className="btn btn-primary color-3 w-100px btn_sm"
              onClick={handlePostDepositPayment}
            >
              후입금 납부
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default List1;
