import { useMemo } from 'react';
import EmptyTr from '../../../../../common/components/empty/EmptyTr';
import { PaginationMain } from '../../../../../common/components/pagination/PaginationMain';
import TableColumnFilterRow, {
  buildTableFilterColumns,
} from '../../../../../common/components/table/TableColumnFilterRow';
import { useTableColumnFilters } from '../../../../../common/hooks/useTableColumnFilters';
import { formatNumberComma } from '../../../../../common/utils/format';
import { fromSearchField } from '../../../../../common/utils/searchField';
import { getTableRowNumber } from '../../../../../common/utils/tableRowNumber';
import {
  GetApprovalDocumentsApiForm,
  GetApprovalDocumentsForm,
  GetApprovalDocumentsFormContents,
} from '../../../../../interfaces/승인처리';
import {
  APPROVAL_LIST_SORT_COLUMNS,
  ApprovalListSortBy,
  getApprovalListSortClass,
  getNextApprovalListSort,
} from '../hooks/approvalProcessingListSort';
import {
  formatApprovalRequestDate,
  getApprovalStatusDisplay,
  getDegreeBadgeClass,
} from '../hooks/approvalProcessingDisplay';

const APPROVAL_FILTER_COLUMNS = buildTableFilterColumns(APPROVAL_LIST_SORT_COLUMNS, {
  // 서브쿼리 별칭 — 백엔드 searchField 화이트리스트 제외
  excludeKeys: ['id', 'totalRuleCount', 'outOfRangeRuleCount'],
});
const APPROVAL_FILTER_KEYS = APPROVAL_FILTER_COLUMNS.map((column) => column.key);

interface ApprovalDocumentListProps {
  approvalDocuments?: GetApprovalDocumentsForm;
  searchParams: GetApprovalDocumentsApiForm;
  selectApprovalDocument: number | null;
  setSelectApprovalDocument: React.Dispatch<
    React.SetStateAction<number | null>
  >;
  onSortChange: (sortBy: string, sortDirection: string) => void;
  /** 헤더 컬럼 필터 → searchField([{key,value}]) */
  onColumnFiltersChange: (filters: Record<string, string>) => void;
}

const ApprovalDocumentList = ({
  approvalDocuments,
  searchParams,
  selectApprovalDocument,
  setSelectApprovalDocument,
  onSortChange,
  onColumnFiltersChange,
}: ApprovalDocumentListProps) => {
  const syncedFilters = useMemo(
    () => fromSearchField(searchParams.searchField),
    [searchParams.searchField],
  );
  const { draftFilters, setDraftFilter, applyColumnFilter } =
    useTableColumnFilters(APPROVAL_FILTER_KEYS, syncedFilters);

  /** 컬럼 검색 — 해당 키 draft 반영 후 searchField 배열로 API 조회 */
  const handleColumnSearch = (key: string) => {
    const nextFilters = applyColumnFilter(key);
    onColumnFiltersChange(nextFilters);
  };

  const listPage = Number(approvalDocuments?.page ?? searchParams.page ?? 1);
  const listSize = Number(approvalDocuments?.size ?? searchParams.size ?? 10);
  const totalCount = approvalDocuments?.totalCount ?? 0;
  const displayTotalCount = formatNumberComma(totalCount);

  const handleSortColumn = (columnId: ApprovalListSortBy) => {
    const next = getNextApprovalListSort(
      columnId,
      searchParams.sortBy,
      searchParams.sortDirection,
    );
    onSortChange(next.sortBy, next.sortDirection);
  };

  const formatCellValue = (
    row: GetApprovalDocumentsFormContents,
    columnId: ApprovalListSortBy,
  ): string => {
    if (columnId === 'requestDate') {
      return formatApprovalRequestDate(row.requestDate);
    }

    if (columnId === 'outOfRangeRuleCount') {
      const count = row.outOfRangeRuleCount;
      return count === null || count === undefined
        ? '-'
        : `${formatNumberComma(count)}건`;
    }

    if (columnId === 'totalRuleCount') {
      return '-';
    }

    const value = row[columnId as keyof GetApprovalDocumentsFormContents];
    if (value === null || value === undefined || value === '') {
      return '-';
    }

    return String(value);
  };

  return (
    <>
      <section className='contents_sec'>
        <div className='contents_header'>
          <p className='c_header_title'>승인 문서 목록</p>
        </div>
        <div className='contents_sec_main'>
          <div className='search_result mb-20px'>
            검색 결과 <b>{displayTotalCount}</b>건
          </div>
          <div className='table_wrap table_border table_y_scroll mb-20px'>
            <table className='my_table minw-1100px'>
              <colgroup>
                <col style={{ width: '70px' }} />
                <col style={{ width: '120px' }} />
                <col style={{ width: '12%' }} />
                <col style={{ width: '12%' }} />
                <col style={{ width: '10%' }} />
                <col style={{ width: '10%' }} />
                <col style={{ width: '10%' }} />
                <col style={{ width: '14%' }} />
                <col style={{ width: '14%' }} />
              </colgroup>
              <thead>
                <tr>
                  {APPROVAL_LIST_SORT_COLUMNS.map((column) => (
                    <th
                      key={column.id}
                      className='pointer'
                      onClick={() => handleSortColumn(column.id)}
                    >
                      {column.label}
                      <div
                        className={getApprovalListSortClass(
                          column.id,
                          searchParams.sortBy,
                          searchParams.sortDirection,
                        )}
                      />
                    </th>
                  ))}
                </tr>
                <TableColumnFilterRow
                  columns={APPROVAL_FILTER_COLUMNS}
                  values={draftFilters}
                  onChange={setDraftFilter}
                  onSearch={handleColumnSearch}
                />
              </thead>
              <tbody>
                {approvalDocuments?.contents &&
                approvalDocuments.contents.length > 0 ? (
                  approvalDocuments.contents.map((row, i) => {
                    const statusDisplay = getApprovalStatusDisplay(row.status);

                    return (
                      <tr
                        key={row.id ?? i}
                        className={`pointer ${
                          selectApprovalDocument === row.id ? 'active' : ''
                        }`}
                        onClick={() =>
                          row.id != null && setSelectApprovalDocument(row.id)
                        }
                      >
                        {APPROVAL_LIST_SORT_COLUMNS.map((column) => (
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
                            {column.id === 'isEmergency' &&
                              (row.isEmergency ? (
                                <span className='status red2 icon'>긴급</span>
                              ) : (
                                '-'
                              ))}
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
                            {column.id !== 'id' &&
                              column.id !== 'isEmergency' &&
                              column.id !== 'degree' &&
                              column.id !== 'status' &&
                              formatCellValue(row, column.id)}
                          </td>
                        ))}
                      </tr>
                    );
                  })
                ) : (
                  <EmptyTr colSpan={APPROVAL_LIST_SORT_COLUMNS.length} />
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
export default ApprovalDocumentList;
