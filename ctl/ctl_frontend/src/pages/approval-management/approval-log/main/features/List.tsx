/**
 * @file 승인 로그 목록 테이블
 * @description GET /api/critical/log 응답 바인딩·헤더 정렬·페이징
 */
import { useMemo } from 'react';
import EmptyTr from '../../../../../common/components/empty/EmptyTr';
import { PaginationMain } from '../../../../../common/components/pagination/PaginationMain';
import TableColumnFilterRow, {
  buildTableFilterColumns,
} from '../../../../../common/components/table/TableColumnFilterRow';
import { useTableColumnFilters } from '../../../../../common/hooks/useTableColumnFilters';
import { formatDisplayCount } from '../../../../../common/utils/format';
import { fromSearchField } from '../../../../../common/utils/searchField';
import { getTableRowNumber } from '../../../../../common/utils/tableRowNumber';
import type {
  GetCriticalLogApiForm,
  GetCriticalLogForm,
  GetCriticalLogFormContents,
} from '../../../../../interfaces/요청로그관련';
import { getApprovalLogStatusDisplay } from '../hooks/approvalLogDisplay';
import {
  APPROVAL_LOG_LIST_SORT_COLUMNS,
  ApprovalLogListSortBy,
  getApprovalLogListSortClass,
  getNextApprovalLogListSort,
} from '../hooks/approvalLogListSort';
import {
  formatCreatedAt,
  formatRequestDate,
} from '../../utils/approvalLogUtils';

const APPROVAL_LOG_FILTER_COLUMNS = buildTableFilterColumns(
  APPROVAL_LOG_LIST_SORT_COLUMNS,
);
const APPROVAL_LOG_FILTER_KEYS = APPROVAL_LOG_FILTER_COLUMNS.map(
  (column) => column.key,
);

interface ListProps {
  listData: GetCriticalLogForm;
  searchParams: GetCriticalLogApiForm;
  isFetched: boolean;
  onSortChange: (sortBy: string, sortDirection: string) => void;
  /** 헤더 컬럼 필터 → searchField([{key,value}]) */
  onColumnFiltersChange: (filters: Record<string, string>) => void;
}

const List = ({
  listData,
  searchParams,
  isFetched,
  onSortChange,
  onColumnFiltersChange,
}: ListProps) => {
  const syncedFilters = useMemo(
    () => fromSearchField(searchParams.searchField),
    [searchParams.searchField],
  );
  const { draftFilters, setDraftFilter, applyColumnFilter } =
    useTableColumnFilters(APPROVAL_LOG_FILTER_KEYS, syncedFilters);

  /** 컬럼 검색 — 해당 키 draft 반영 후 searchField 배열로 API 조회 */
  const handleColumnSearch = (key: string) => {
    const nextFilters = applyColumnFilter(key);
    onColumnFiltersChange(nextFilters);
  };

  const listContents = listData.contents ?? [];
  const totalCount = listData.totalCount ?? 0;
  const listPage = Number(searchParams.page || listData.page || 1);
  const listSize = Number(searchParams.size || listData.size || 10);
  const displayTotalCount = formatDisplayCount(totalCount, isFetched);

  const handleSortColumn = (columnId: ApprovalLogListSortBy) => {
    const next = getNextApprovalLogListSort(
      columnId,
      searchParams.sortBy,
      searchParams.sortDirection,
    );
    onSortChange(next.sortBy, next.sortDirection);
  };

  const formatCellValue = (
    row: GetCriticalLogFormContents,
    columnId: ApprovalLogListSortBy,
  ): string => {
    if (columnId === 'requestDate') {
      return formatRequestDate(row.requestDate);
    }

    if (columnId === 'createdAt') {
      return formatCreatedAt(row.createdAt);
    }

    if (columnId === 'approverName') {
      const name = row.approverName ?? '-';
      const position = row.approverPositionName;
      const department = row.approverDepartmentName;
      const detail = [position, department].filter(Boolean).join(' · ');
      return detail ? `${name} (${detail})` : name;
    }

    const value = row[columnId as keyof GetCriticalLogFormContents];
    if (value === null || value === undefined || value === '') {
      return '-';
    }

    return String(value);
  };

  const renderStatusCell = (status?: string) => {
    const display = getApprovalLogStatusDisplay(status);
    if (!status) return '-';

    return <span className={display.className}>{display.label}</span>;
  };

  return (
    <section className='contents_sec'>
      <div className='contents_header'>
        <p className='c_header_title'>승인 로그 목록</p>
      </div>
      <div className='contents_sec_main'>
        <div className='search_result mb-20px'>
          검색 결과 <b>{displayTotalCount}</b>건
        </div>
        <div className='table_wrap table_border table_y_scroll mb-20px'>
          <table className='my_table minw-1400px'>
            <colgroup>
              <col style={{ width: '60px' }} />
              <col style={{ width: '70px' }} />
              <col style={{ width: '10%' }} />
              <col style={{ width: '10%' }} />
              <col style={{ width: '12%' }} />
              <col style={{ width: '8%' }} />
              <col style={{ width: '12%' }} />
              <col style={{ width: '9%' }} />
              <col style={{ width: '8%' }} />
              <col style={{ width: '8%' }} />
              <col style={{ width: '9%' }} />
            </colgroup>
            <thead>
              <tr>
                {APPROVAL_LOG_LIST_SORT_COLUMNS.map((column) => (
                  <th
                    key={column.id}
                    className='pointer'
                    onClick={() => handleSortColumn(column.id)}
                  >
                    {column.label}
                    <div
                      className={getApprovalLogListSortClass(
                        column.id,
                        searchParams.sortBy,
                        searchParams.sortDirection,
                      )}
                    />
                  </th>
                ))}
              </tr>
              <TableColumnFilterRow
                columns={APPROVAL_LOG_FILTER_COLUMNS}
                values={draftFilters}
                onChange={setDraftFilter}
                onSearch={handleColumnSearch}
              />
            </thead>
            <tbody>
              {listContents.length === 0 && isFetched && (
                <EmptyTr
                  colSpan={APPROVAL_LOG_LIST_SORT_COLUMNS.length}
                  msg='데이터 자료가 없습니다.'
                />
              )}
              {listContents.map((row, index) => (
                <tr key={row.id ?? index}>
                  {APPROVAL_LOG_LIST_SORT_COLUMNS.map((column) => (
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
                          index,
                          page: listPage,
                          pageSize: listSize,
                          totalCount,
                          sortBy: searchParams.sortBy,
                          sortDirection: searchParams.sortDirection,
                        })}
                      {column.id === 'isEmergency' &&
                        (row.isEmergency ? (
                          <span className='status red2 icon'>긴급</span>
                        ) : (
                          '-'
                        ))}
                      {column.id === 'statusBefore' &&
                        renderStatusCell(row.statusBefore)}
                      {column.id === 'statusAfter' &&
                        renderStatusCell(row.statusAfter)}
                      {column.id !== 'id' &&
                        column.id !== 'isEmergency' &&
                        column.id !== 'statusBefore' &&
                        column.id !== 'statusAfter' &&
                        formatCellValue(row, column.id)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className='contents_bottom_wrap'>
          <PaginationMain totalCount={totalCount} limit={listSize} />
        </div>
      </div>
    </section>
  );
};

export default List;
