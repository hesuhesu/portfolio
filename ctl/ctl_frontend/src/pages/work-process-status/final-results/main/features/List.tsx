/**
 * @file 최종 결과지 목록 테이블
 * @description GET /api/results 응답 바인딩·헤더 정렬·페이징·다운로드
 */
import { useMemo, type MouseEvent } from 'react';
import EmptyTr from '../../../../../common/components/empty/EmptyTr';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import { PaginationMain } from '../../../../../common/components/pagination/PaginationMain';
import TableColumnFilterRow, {
  buildTableFilterColumns,
} from '../../../../../common/components/table/TableColumnFilterRow';
import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';
import { useModal } from '../../../../../common/hooks/useModal';
import { useTableColumnFilters } from '../../../../../common/hooks/useTableColumnFilters';
import { formatNumberComma } from '../../../../../common/utils/format';
import { fromSearchField } from '../../../../../common/utils/searchField';
import { getTableRowNumber } from '../../../../../common/utils/tableRowNumber';
import type {
  GetResultsApiForm,
  GetResultsForm,
  GetResultsFormContents,
} from '../../../../../interfaces/최종결과지';
import {
  downloadFinalResultFile,
  extractFileNameFromUrl,
  formatResultCreatedAt,
} from '../../utils/finalResultsUtils';
import {
  FINAL_RESULTS_LIST_SORT_COLUMNS,
  FinalResultsListSortBy,
  getFinalResultsListSortClass,
  getNextFinalResultsListSort,
} from '../hooks/finalResultsListSort';

const FINAL_RESULTS_FILTER_COLUMNS = [
  ...buildTableFilterColumns(FINAL_RESULTS_LIST_SORT_COLUMNS),
  { key: 'download', filterable: false as const },
];
const FINAL_RESULTS_FILTER_KEYS = FINAL_RESULTS_FILTER_COLUMNS.map(
  (column) => column.key,
);

interface ListProps {
  listData: GetResultsForm;
  searchParams: GetResultsApiForm;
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
  const { goToNavigation } = useGoToNavigation();
  const { errorModal } = useModal();
  const syncedFilters = useMemo(
    () => fromSearchField(searchParams.searchField),
    [searchParams.searchField],
  );
  const { draftFilters, setDraftFilter, applyColumnFilter } =
    useTableColumnFilters(FINAL_RESULTS_FILTER_KEYS, syncedFilters);

  /** 컬럼 검색 — 해당 키 draft 반영 후 searchField 배열로 API 조회 */
  const handleColumnSearch = (key: string) => {
    const nextFilters = applyColumnFilter(key);
    onColumnFiltersChange(nextFilters);
  };

  const listContents = listData.contents ?? [];
  const totalCount = listData.totalCount ?? 0;
  const listPage = Number(searchParams.page || listData.page || 1);
  const listSize = Number(searchParams.size || listData.size || 10);
  const displayTotalCount = formatNumberComma(totalCount);

  const handleSortColumn = (columnId: FinalResultsListSortBy) => {
    const next = getNextFinalResultsListSort(
      columnId,
      searchParams.sortBy,
      searchParams.sortDirection,
    );
    onSortChange(next.sortBy, next.sortDirection);
  };

  const handleDetail = (row: GetResultsFormContents) => {
    if (!row.progressStatusId) return;
    goToNavigation(
      `work-process-status/detail/${row.progressStatusId}`,
      {},
      false,
    );
  };

  /** 다운로드 — 행 클릭(상세 이동)과 분리, 실패 시 모달 */
  const handleDownloadClick = async (
    event: MouseEvent<HTMLButtonElement>,
    url?: string,
  ) => {
    event.stopPropagation();
    event.preventDefault();

    const success = await downloadFinalResultFile(url);
    if (!success) {
      errorModal('파일 다운로드에 실패했습니다.');
    }
  };

  const formatCellValue = (
    row: GetResultsFormContents,
    columnId: FinalResultsListSortBy,
  ): string => {
    if (columnId === 'createdAt') {
      return formatResultCreatedAt(row.createdAt);
    }

    if (columnId === 'url') {
      return extractFileNameFromUrl(row.url);
    }

    const value = row[columnId as keyof GetResultsFormContents];
    if (value === null || value === undefined || value === '') {
      return '-';
    }

    return String(value);
  };

  return (
    <section className='contents_sec'>
      <div className='contents_header'>
        <p className='c_header_title'>최종 결과지 목록</p>
      </div>
      <div className='contents_sec_main'>
        <div className='search_result mb-20px'>
          검색 결과 <b>{displayTotalCount}</b>건
        </div>
        <div className='table_wrap table_border mb-20px'>
          <table className='my_table minw-900px'>
            <colgroup>
              <col style={{ width: '70px' }} />
              <col style={{ width: 'auto' }} />
              <col style={{ width: 'auto' }} />
              <col style={{ width: '15%' }} />
              <col style={{ width: '94px' }} />
            </colgroup>
            <thead>
              <tr>
                {FINAL_RESULTS_LIST_SORT_COLUMNS.map((column) => (
                  <th
                    key={column.id}
                    className={column.id === 'url' ? undefined : 'pointer'}
                    onClick={() => {
                      if (column.id === 'url') return;
                      handleSortColumn(column.id);
                    }}
                  >
                    {column.label}
                    {column.id !== 'url' && (
                      <div
                        className={getFinalResultsListSortClass(
                          column.id,
                          searchParams.sortBy,
                          searchParams.sortDirection,
                        )}
                      />
                    )}
                  </th>
                ))}
                <th className='t-center'>다운로드</th>
              </tr>
              <TableColumnFilterRow
                columns={FINAL_RESULTS_FILTER_COLUMNS}
                values={draftFilters}
                onChange={setDraftFilter}
                onSearch={handleColumnSearch}
              />
            </thead>
            <tbody>
              {listContents.length === 0 && isFetched && (
                <EmptyTr
                  colSpan={FINAL_RESULTS_LIST_SORT_COLUMNS.length + 1}
                  msg='데이터 자료가 없습니다.'
                />
              )}
              {listContents.map((row, index) => (
                <tr
                  key={row.id ?? index}
                  className={row.progressStatusId ? 'pointer' : undefined}
                  onClick={() => handleDetail(row)}
                >
                  {FINAL_RESULTS_LIST_SORT_COLUMNS.map((column) => (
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
                      {column.id !== 'id' && formatCellValue(row, column.id)}
                    </td>
                  ))}
                  <td className='t-center' style={{ padding: '2px 6px' }}>
                    {row.url ? (
                      <TotalBtn
                        btnText='다운로드'
                        className='color2'
                        onClick={(event) => handleDownloadClick(event, row.url)}
                      />
                    ) : (
                      '-'
                    )}
                  </td>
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
