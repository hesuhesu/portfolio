import React from 'react';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import {
  ReturnsListItemType,
  ReturnsListMapType,
  ReturnsListSearchParamType,
} from '../../interface';
import { useFormContext } from 'react-hook-form';
import EmptyTr from '../../../../common/component/EmptyTr';
import DisplayNumber from '../../../../common/component/fields/number/DisplayNumber';
import dayjs from 'dayjs';
import { PaginationMain } from '../../../../common/component/pagination/PaginationMain';
import { useAtomValue } from 'jotai/index';
import { jwtInfo } from '../../../../common/state';
import useCheckboxHandler from '../../../../common/hooks/useCheckboxHandler';
import useUpdateReturnsStatus from '../../detail/hooks/useUpdateReturnsStatus';
import { useModal } from '../../../../common/hooks/useModal';
import ReturnsTypeChip from '../../feature/ReturnsTypeChip';
import ReturnsStatusChip from '../../feature/ReturnsStatusChip';
import SortableTh from '../../../../common/component/table/SortableTh';
import { cycleListSortDir } from '../../../../common/utils/listSort';

interface Props {
  returnsListMap: ReturnsListMapType;
  searchParams: ReturnsListSearchParamType;
  setSearchParams: (
    updater: (prev: ReturnsListSearchParamType) => ReturnsListSearchParamType,
  ) => void;
}

export default function List({
  returnsListMap,
  searchParams,
  setSearchParams,
}: Props) {
  const jwt = useAtomValue(jwtInfo);
  const { goToNavigation } = useGoToNavigation();
  const { handleModal } = useModal();

  const { watch } = useFormContext<ReturnsListSearchParamType>();

  const list = returnsListMap.datas ?? [];
  const totalCount = returnsListMap.total ?? 0;
  const pageNo = watch('pageNo');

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

  // 행 클릭 callback
  const clickRow = (item: ReturnsListItemType) => {
    goToNavigation(`returns/management/${item.returnsId}`, {}, false);
  };

  // 반품 등록 버튼
  const btnCreate = () => {
    goToNavigation(`returns/create`, {}, false);
  };

  const {
    checkedItems,
    setCheckedItems,
    isAllCheck,
    isCheck,
    isNoneCheck,
    clickAllCheck,
    clickCheck,
    reset,
  } = useCheckboxHandler(
    list,
    'returnsId',
    true,
    (item) => item.returnsStatus === '대기',
  );

  // 반품 상태 수정 버튼
  const closeCallback = () => {
    reset();
  };
  const { mutate: mutateUpdateReturnsStatus } =
    useUpdateReturnsStatus(closeCallback);
  const btnChangeStatus = (newStatus: number) => {
    handleModal({
      isOpen: true,
      type: 'warning',
      contents:
        (newStatus === 1
          ? '승인'
          : newStatus === 2
            ? '거절'
            : newStatus === 4
              ? '취소'
              : '수정') + '하시겠습니까?',
      callback: () =>
        mutateUpdateReturnsStatus({
          returnsIdList: checkedItems.map((item) => item.returnsId),
          newStatus,
        }),
    });
  };

  // 상태 칩 renderer
  const StatusChip = ({ item }: { item: ReturnsListItemType }) => {
    let className = '';

    switch (item.returnsStatus) {
      case '취소':
        className = 'color-5';
        break;
      case '처리 완료':
        className = 'color-4';
        break;
      case '거절':
        className = 'color-3';
        break;
      case '승인':
        className = 'color-1';
        break;
      case '대기':
        className = 'color-5';
        break;
    }

    return (
      <span className={`pill_status h-30px ${className}`}>
        {item.returnsStatus}
      </span>
    );
  };

  // 상태 칩 renderer
  const TypeChip = ({ item }: { item: ReturnsListItemType }) => {
    let className = '';

    switch (item.returnsType) {
      case '일반반품':
        className = 'color-1';
        break;
      case '공장반품':
        className = 'color-4';
        break;
    }

    return (
      <span className={`pill_status h-30px ${className}`}>
        {item.returnsType}
      </span>
    );
  };

  return (
    <div className="card mycard">
      <div className="card-body">
        <h3 className="card_heading mb-20px">R 목록</h3>
        <div className="table_stats">
          검색 결과 <span>{totalCount}</span>건
        </div>

        <div className="table_scroll mb-25px">
          <table className="table table-bordered my_table">
            <colgroup>
              {jwt?.role === '1' && <col style={{ width: '5%' }} />}
              <col style={{ width: '5%' }} />
              <col style={{ width: '20%' }} />
              <col style={{ width: '250px' }} />
              <col style={{ width: '250px' }} />
              {jwt?.role !== '3' && <col style={{ width: '125px' }} />}
              {jwt?.role !== '3' && <col style={{ width: '125px' }} />}
              <col style={{ width: '125px' }} />
              <col style={{ width: '125px' }} />
              <col style={{ width: '125px' }} />
            </colgroup>
            <thead>
              <tr>
                {jwt?.role === '1' && (
                  <th className="pointer" onClick={clickAllCheck}>
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={isAllCheck}
                    />
                  </th>
                )}
                <th>No.</th>
                <SortableTh
                  label="상품명"
                  sortKey="productName"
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
                  className="text-center"
                />
                <SortableTh
                  label="가맹점"
                  sortKey="franchiseName"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                {jwt?.role !== '3' && (
                  <SortableTh
                    label="수량"
                    sortKey="count"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                )}
                {jwt?.role !== '3' && (
                  <SortableTh
                    label="금액(원)"
                    sortKey="amount"
                    activeSortBy={searchParams.sortBy}
                    activeSortDir={searchParams.sortDir}
                    onSort={handleColumnSort}
                    className="text-center"
                  />
                )}
                <SortableTh
                  label="R 방법"
                  sortKey="returnsType"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="상태"
                  sortKey="returnsStatus"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
                <SortableTh
                  label="R 요청일"
                  sortKey="returnsAt"
                  activeSortBy={searchParams.sortBy}
                  activeSortDir={searchParams.sortDir}
                  onSort={handleColumnSort}
                  className="text-center"
                />
              </tr>
            </thead>
            <tbody>
              {list.length === 0 ? (
                <EmptyTr />
              ) : (
                list.map((item, idx) => (
                  <tr
                    className={`pointer ${isCheck(item) ? 'grey' : ''}`}
                    onClick={() => clickRow(item)}
                  >
                    {jwt?.role === '1' && (
                      <td
                        className="text-center"
                        onClick={(e) => {
                          e.stopPropagation();
                          clickCheck(item);
                        }}
                      >
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={isCheck(item)}
                        />
                      </td>
                    )}
                    {/* NOTE: reverse list index */}
                    <td className="text-center">
                      {totalCount - (pageNo - 1) * 10 - idx}
                    </td>
                    <td>{item.productName}</td>
                    <td className="text-center">{item.customerName}</td>
                    <td className="text-center">{item.franchiseName}</td>
                    {jwt?.role !== '3' && (
                      <td className="text-end">
                        <DisplayNumber value={item.count} />
                      </td>
                    )}
                    {jwt?.role !== '3' && (
                      <td className="text-end">
                        <DisplayNumber value={item.amount} />
                      </td>
                    )}
                    <td className="text-center">
                      <ReturnsTypeChip returnsType={item.returnsType} />
                    </td>
                    <td className="text-center">
                      <ReturnsStatusChip returnsStatus={item.returnsStatus} />
                    </td>
                    <td className="text-center">
                      {dayjs(item.returnsAt).isValid() &&
                        dayjs(item.returnsAt).format('YYYY.MM.DD')}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="row mt-25px">
          <div className="col-2"></div>
          <div className="col-8">
            <PaginationMain totalCount={totalCount} />
          </div>
          <div className="col-2 d-flex align-items-center justify-content-end">
            {jwt?.role === '1' && (
              <>
                <button
                  className="btn btn-success w-90px btn_md"
                  onClick={() => btnChangeStatus(1)}
                  disabled={checkedItems.length === 0}
                >
                  R 승인
                </button>
                <button
                  className="btn btn-danger w-90px btn_md ms-5px"
                  onClick={() => btnChangeStatus(2)}
                  disabled={checkedItems.length === 0}
                >
                  R 거절
                </button>
              </>
            )}
            {(jwt?.role === '2' || jwt?.role === '3') && (
              <button
                className="btn btn-primary color-2 w-90px btn_md ms-5px"
                onClick={btnCreate}
              >
                R 등록
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
