import { useMemo } from 'react';
import EmptyTr from '../../../../common/components/empty/EmptyTr';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import { PaginationMain } from '../../../../common/components/pagination/PaginationMain';
import TableColumnFilterRow, {
  buildTableFilterColumns,
} from '../../../../common/components/table/TableColumnFilterRow';
import useGoToNavigation from '../../../../common/hooks/useGoToNavigation';
import { useMenuPermission } from '../../../../common/hooks/useMenuPermission';
import { useTableColumnFilters } from '../../../../common/hooks/useTableColumnFilters';
import { MENU_ID } from '../../../../common/utils/menuPermissionUtils';
import { formatNumberComma } from '../../../../common/utils/format';
import { fromSearchField } from '../../../../common/utils/searchField';
import { getTableRowNumber } from '../../../../common/utils/tableRowNumber';
import {
  GetProgressApiForm,
  GetProgressForm,
  GetProgressFormContents,
} from '../../../../interfaces/업무진행현황';
import { useApprovalEmergencyMarkAction } from '../../../approval-management/approval-processing/main/hooks/useApprovalEmergencyMarkAction';
import {
  WORK_PROGRESS_LIST_SORT_COLUMNS,
  WorkProgressListSortBy,
  getNextWorkProgressListSort,
  getWorkProgressListSortClass,
} from '../hooks/workProgressListSort';
import {
  formatValidationDatetime,
  getDegreeBadgeClass,
  getStatusDisplay,
} from '../hooks/workProgressDisplay';

const WORK_PROGRESS_FILTER_COLUMNS = buildTableFilterColumns(
  WORK_PROGRESS_LIST_SORT_COLUMNS,
);
const WORK_PROGRESS_FILTER_KEYS = WORK_PROGRESS_FILTER_COLUMNS.map(
  (column) => column.key,
);

interface ListProps {
  getProgress?: GetProgressForm;
  searchParams: GetProgressApiForm;
  onSortChange: (sortBy: string, sortDirection: string) => void;
  /** 헤더 컬럼 필터 → searchField([{key,value}]) */
  onColumnFiltersChange: (filters: Record<string, string>) => void;
}

const List = ({
  getProgress,
  searchParams,
  onSortChange,
  onColumnFiltersChange,
}: ListProps) => {
  const { goToNavigation } = useGoToNavigation();
  const { canEdit: canEditApproval } = useMenuPermission(MENU_ID.approval);
  const { confirmMarkEmergency, isEmergencyPending } =
    useApprovalEmergencyMarkAction();
  const syncedFilters = useMemo(
    () => fromSearchField(searchParams.searchField),
    [searchParams.searchField],
  );
  const { draftFilters, setDraftFilter, applyColumnFilter } =
    useTableColumnFilters(WORK_PROGRESS_FILTER_KEYS, syncedFilters);

  /** 컬럼 검색 — 해당 키 draft 반영 후 searchField 배열로 API 조회 */
  const handleColumnSearch = (key: string) => {
    const nextFilters = applyColumnFilter(key);
    onColumnFiltersChange(nextFilters);
  };

  const listPage = Number(getProgress?.page ?? searchParams.page ?? 1);
  const listSize = Number(getProgress?.size ?? searchParams.size ?? 10);
  const totalCount = getProgress?.totalCount ?? 0;
  const displayTotalCount = formatNumberComma(totalCount);

  const handleSortColumn = (columnId: WorkProgressListSortBy) => {
    const next = getNextWorkProgressListSort(
      columnId,
      searchParams.sortBy,
      searchParams.sortDirection,
    );
    onSortChange(next.sortBy, next.sortDirection);
  };

  const handleDetail = (row: GetProgressFormContents) => {
    if (!row.id) return;
    goToNavigation(`work-process-status/detail/${row.id}`, {}, false);
  };

  const formatCellValue = (
    row: GetProgressFormContents,
    columnId: WorkProgressListSortBy,
  ): string => {
    if (columnId === 'riskScore') {
      return row.riskScore === null || row.riskScore === undefined
        ? '-'
        : formatNumberComma(row.riskScore);
    }

    if (columnId === 'validationDatetime') {
      return formatValidationDatetime(row.validationDatetime);
    }

    const value = row[columnId as keyof GetProgressFormContents];
    if (value === null || value === undefined || value === '') {
      return '-';
    }

    return String(value);
  };

  /** 긴급 컬럼 — 이미 긴급이면 뱃지, REQUEST+미긴급이면 버튼, 그 외 - */
  const renderEmergencyCell = (row: GetProgressFormContents) => {
    if (row.isEmergency) {
      return <span className='status red2 icon'>긴급</span>;
    }

    if (row.status === 'REQUEST' && canEditApproval && row.id != null) {
      return (
        <TotalBtn
          btnText='긴급 처리'
          className='line h-26px'
          onClick={(event) => {
            event.stopPropagation();
            confirmMarkEmergency(row.id);
          }}
          disabled={isEmergencyPending}
        />
      );
    }

    return '-';
  };

  return (
    <>
      <section className='contents_sec'>
        <div className='contents_header'>
          <p className='c_header_title'>검증 건 목록</p>
        </div>
        <div className='contents_sec_main'>
          <div className='search_result mb-20px'>
            검색 결과 <b>{displayTotalCount}</b>건
          </div>
          <div className='table_wrap table_border mb-20px'>
            <table className='my_table'>
              <colgroup>
                <col style={{ width: '70px' }} />
                <col />
                <col />
                <col style={{ width: '16.6%' }} />
                <col style={{ width: '11%' }} />
                <col style={{ width: '60px' }} />
                <col style={{ width: '90px' }} />
                <col style={{ width: '110px' }} />
                <col style={{ width: '120px' }} />
              </colgroup>
              <thead>
                <tr>
                  {WORK_PROGRESS_LIST_SORT_COLUMNS.map((column) => (
                    <th
                      key={column.id}
                      className='pointer'
                      onClick={() => handleSortColumn(column.id)}
                    >
                      {column.label}
                      <div
                        className={getWorkProgressListSortClass(
                          column.id,
                          searchParams.sortBy,
                          searchParams.sortDirection,
                        )}
                      />
                    </th>
                  ))}
                </tr>
                <TableColumnFilterRow
                  columns={WORK_PROGRESS_FILTER_COLUMNS}
                  values={draftFilters}
                  onChange={setDraftFilter}
                  onSearch={handleColumnSearch}
                />
              </thead>
              <tbody>
                {getProgress?.contents && getProgress.contents.length > 0 ? (
                  getProgress.contents.map((row, i) => {
                    const statusDisplay = getStatusDisplay(row.status);

                    return (
                      <tr
                        key={row.id ?? i}
                        className='pointer'
                        onClick={() => handleDetail(row)}
                      >
                        {WORK_PROGRESS_LIST_SORT_COLUMNS.map((column) => (
                          <td
                            key={column.id}
                            className={
                              column.align === 'left'
                                ? 't-left'
                                : column.align === 'right'
                                  ? 't-right'
                                  : undefined
                            }
                          >
                            {column.id === 'id' &&
                              getTableRowNumber({
                                index: i,
                                page: listPage,
                                pageSize: listSize,
                                totalCount,
                                sortBy: searchParams.sortBy,
                                sortDirection: searchParams.sortDirection,
                              })}
                            {column.id === 'degree' && row.degree && (
                              <div
                                className={`badge ${getDegreeBadgeClass(row.degree)}`}
                              >
                                {row.degree}
                              </div>
                            )}
                            {column.id === 'status' && row.status && (
                              <span className={statusDisplay.className}>
                                {statusDisplay.label}
                              </span>
                            )}
                            {column.id === 'isEmergency' &&
                              renderEmergencyCell(row)}
                            {column.id !== 'id' &&
                              column.id !== 'degree' &&
                              column.id !== 'status' &&
                              column.id !== 'isEmergency' &&
                              formatCellValue(row, column.id)}
                          </td>
                        ))}
                      </tr>
                    );
                  })
                ) : (
                  <EmptyTr colSpan={WORK_PROGRESS_LIST_SORT_COLUMNS.length} />
                )}
              </tbody>
            </table>
          </div>
          <div className='contents_bottom_wrap'>
            <PaginationMain totalCount={totalCount} limit={listSize} />
          </div>
        </div>
      </section>
    </>
  );
};

export default List;
