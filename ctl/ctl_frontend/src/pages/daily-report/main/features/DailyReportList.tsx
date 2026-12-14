/**
 * @file 데일리 리포트 목록 테이블
 * @description GET /api/daily 응답 바인딩·헤더 정렬·페이징·컬럼 필터(searchField)
 */
import { useMemo } from 'react';
import EmptyTr from '../../../../common/components/empty/EmptyTr';
import { PaginationMain } from '../../../../common/components/pagination/PaginationMain';
import CustomSelectC from '../../../../common/components/selectbox/CustomSelectC';
import TableColumnFilterRow, {
  buildTableFilterColumns,
} from '../../../../common/components/table/TableColumnFilterRow';
import { useTableColumnFilters } from '../../../../common/hooks/useTableColumnFilters';
import {
  formatDisplayCount,
  formatNumberComma,
} from '../../../../common/utils/format';
import { getTableRowNumber } from '../../../../common/utils/tableRowNumber';
import {
  fromDailySearchField,
  GetDailyApiForm,
  GetDailyForm,
  GetDailyFormContents,
} from '../../../../interfaces/데일리리포트';
import {
  DAILY_REPORT_LIST_SORT_COLUMNS,
  DailyReportListSortBy,
  getDailyReportListSortClass,
  getNextDailyReportListSort,
} from '../hooks/dailyReportListSort';

const DAILY_FILTER_COLUMNS = buildTableFilterColumns(DAILY_REPORT_LIST_SORT_COLUMNS);
const DAILY_FILTER_KEYS = DAILY_FILTER_COLUMNS.map((column) => column.key);

const PAGE_SIZE_OPTIONS = [
  { value: '10', label: '항목 수(10개)' },
  { value: '20', label: '항목 수(20개)' },
  { value: '50', label: '항목 수(50개)' },
  { value: '100', label: '항목 수(100개)' },
];

interface DailyReportListProps {
  getDaily?: GetDailyForm;
  searchParams: GetDailyApiForm;
  isDailyListFetched: boolean;
  onSortChange: (sortBy: string, sortDirection: string) => void;
  /** 페이지 크기(size) 변경 — URL 반영 후 즉시 재조회 */
  onSizeChange: (size: number) => void;
  /** 헤더 컬럼 필터 → searchField([{key,value}]) */
  onColumnFiltersChange: (filters: Record<string, string>) => void;
}

/** 테이블 셀 값 — 숫자 컬럼은 콤마 포맷 */
const formatCellValue = (
  row: GetDailyFormContents,
  columnId: DailyReportListSortBy,
): string => {
  const value = row[columnId as keyof GetDailyFormContents];

  if (value === null || value === undefined || value === '') {
    return '-';
  }

  if (
    columnId === 'unitPrice' ||
    columnId === 'extendedPrice' ||
    columnId === 'qty'
  ) {
    return formatNumberComma(value as number);
  }

  return String(value);
};

const DailyReportList = ({
  getDaily,
  searchParams,
  isDailyListFetched,
  onSortChange,
  onSizeChange,
  onColumnFiltersChange,
}: DailyReportListProps) => {
  const syncedFilters = useMemo(
    () => fromDailySearchField(searchParams.searchField),
    [searchParams.searchField],
  );

  const { draftFilters, setDraftFilter, applyColumnFilter } =
    useTableColumnFilters(DAILY_FILTER_KEYS, syncedFilters);

  const listPage = Number(getDaily?.page ?? searchParams.page ?? 1);
  const listSize = Number(getDaily?.size ?? searchParams.size ?? 10);
  const totalCount = getDaily?.totalCount ?? 0;
  const displayTotalCount = formatDisplayCount(totalCount, isDailyListFetched);

  const sizeOptions = PAGE_SIZE_OPTIONS.some(
    (option) => option.value === String(listSize),
  )
    ? PAGE_SIZE_OPTIONS
    : [
        ...PAGE_SIZE_OPTIONS,
        { value: String(listSize), label: `항목 수(${listSize}개)` },
      ];

  const handleSortColumn = (columnId: DailyReportListSortBy) => {
    const next = getNextDailyReportListSort(
      columnId,
      searchParams.sortBy,
      searchParams.sortDirection,
    );
    onSortChange(next.sortBy, next.sortDirection);
  };

  /** 컬럼 검색 — 해당 키 draft 반영 후 searchField 배열로 API 조회 */
  const handleColumnSearch = (key: string) => {
    const nextFilters = applyColumnFilter(key);
    onColumnFiltersChange(nextFilters);
  };

  return (
    <>
      <section className='contents_sec'>
        <div className='contents_header'>
          <p className='c_header_title'>Daily Report 목록</p>
        </div>
        <div className='contents_sec_main'>
          <div className='search_result flex_row_between_center mb-20px'>
            <span>
              검색 결과 <b>{displayTotalCount}</b>건
            </span>
            <CustomSelectC
              value={String(listSize)}
              onSelect={(value) => onSizeChange(Number(value))}
              options={sizeOptions}
              className='page_size_select'
            />
          </div>
          <div
            className={`table_wrap table_border mb-20px${
              listSize > 20 || (getDaily?.contents?.length ?? 0) > 20
                ? ' table_y_scroll'
                : ''
            }`}
          >
            <table className='my_table minw-1500px'>
              <colgroup>
                <col style={{ width: '60px' }} />
                <col style={{ width: '7%' }} />
                <col style={{ width: '6%' }} />
                <col style={{ width: '8%' }} />
                <col style={{ width: '10%' }} />
                <col style={{ width: '19%' }} />
                <col style={{ width: '4.5%' }} />
                <col style={{ width: '4.5%' }} />
                <col style={{ width: '8%' }} />
                <col style={{ width: '10%' }} />
                <col style={{ width: '4.5%' }} />
                <col style={{ width: '7.8%' }} />
                <col style={{ width: '9.6%' }} />
              </colgroup>
              <thead>
                <tr>
                  {DAILY_REPORT_LIST_SORT_COLUMNS.map((column) => (
                    <th
                      key={column.id}
                      className='pointer'
                      onClick={() => handleSortColumn(column.id)}
                    >
                      {column.label}
                      <div
                        className={getDailyReportListSortClass(
                          column.id,
                          searchParams.sortBy,
                          searchParams.sortDirection,
                        )}
                      />
                    </th>
                  ))}
                </tr>
                <TableColumnFilterRow
                  columns={DAILY_FILTER_COLUMNS}
                  values={draftFilters}
                  onChange={setDraftFilter}
                  onSearch={handleColumnSearch}
                />
              </thead>
              <tbody>
                {getDaily?.contents && getDaily.contents.length > 0 ? (
                  getDaily.contents.map((row, i) => (
                    <tr key={row.id ?? i} className='pointer'>
                      {DAILY_REPORT_LIST_SORT_COLUMNS.map((column) => (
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
                          {column.id === 'id'
                            ? getTableRowNumber({
                                index: i,
                                page: listPage,
                                pageSize: listSize,
                                totalCount,
                                sortBy: searchParams.sortBy,
                                sortDirection: searchParams.sortDirection,
                              })
                            : formatCellValue(row, column.id)}
                        </td>
                      ))}
                    </tr>
                  ))
                ) : (
                  <EmptyTr colSpan={DAILY_REPORT_LIST_SORT_COLUMNS.length} />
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

export default DailyReportList;
