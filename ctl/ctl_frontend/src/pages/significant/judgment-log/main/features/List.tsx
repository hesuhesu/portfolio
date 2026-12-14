/**
 * @file 판단로그 목록 테이블
 * @description No. · 판단로그 ID · 내용 · 관련 INV · 작성자 · 작성일자
 */
import { useMemo } from 'react';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import EmptyTr from '../../../../../common/components/empty/EmptyTr';
import { PaginationMain } from '../../../../../common/components/pagination/PaginationMain';
import TableColumnFilterRow from '../../../../../common/components/table/TableColumnFilterRow';
import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';
import { useTableColumnFilters } from '../../../../../common/hooks/useTableColumnFilters';
import { formatDisplayCount } from '../../../../../common/utils/format';
import { fromSearchField } from '../../../../../common/utils/searchField';
import { getTableRowNumber } from '../../../../../common/utils/tableRowNumber';
import { useGetSpecialsDecisionLogsExport } from '../../../../../hooks/판단로그/useGetSpecialsDecisionLogsExport';
import {
  getListSortClass,
  getNextListSort,
} from '../../../../business-management/main/hooks/listSort';
import type {
  GetSpecialsDecisionLogsApiForm,
  GetSpecialsDecisionLogsExportApiForm,
  GetSpecialsDecisionLogsForm,
  GetSpecialsDecisionLogsFormContents,
} from '../../../../../interfaces/판단로그';
import {
  formatCreatedAt,
  LIST_PAGE_SIZE,
  type DecisionLogLocationState,
} from '../../utils/decisionLogUtils';

const JUDGMENT_LOG_FILTER_COLUMNS = [
  { key: 'id', filterable: false },
  { key: 'logId' },
  { key: 'content' },
  { key: 'inv' },
  { key: 'author' },
  { key: 'createdAt' },
];
const JUDGMENT_LOG_FILTER_KEYS = JUDGMENT_LOG_FILTER_COLUMNS.map(
  (column) => column.key,
);

interface ListProps {
  listData: GetSpecialsDecisionLogsForm;
  searchParams: GetSpecialsDecisionLogsApiForm;
  isFetched: boolean;
  onSortChange: (sortBy: string, sortDirection: string) => void;
  /** 헤더 컬럼 필터 → searchField([{key,value}]) */
  onColumnFiltersChange: (filters: Record<string, string>) => void;
}

/** export API — 빈 문자열 파라미터 제외, 목록 필터와 동일 조건 */
const buildDecisionLogExportParams = (
  searchParams: GetSpecialsDecisionLogsApiForm,
): GetSpecialsDecisionLogsExportApiForm => {
  const params: GetSpecialsDecisionLogsExportApiForm = {};

  if (searchParams.startDate) {
    params.startDate = searchParams.startDate;
  }
  if (searchParams.endDate) {
    params.endDate = searchParams.endDate;
  }
  if (searchParams.searchKeyword) {
    params.searchKeyword = searchParams.searchKeyword;
  }
  if (searchParams.sortBy) {
    params.sortBy = searchParams.sortBy;
  }
  if (searchParams.sortDirection) {
    params.sortDirection = searchParams.sortDirection;
  }

  return params;
};

const List = ({
  listData,
  searchParams,
  isFetched,
  onSortChange,
  onColumnFiltersChange,
}: ListProps) => {
  const { goToNavigation } = useGoToNavigation();
  const { mutate: exportDecisionLogs, isPending: isExportPending } =
    useGetSpecialsDecisionLogsExport(1);
  const syncedFilters = useMemo(
    () => fromSearchField(searchParams.searchField),
    [searchParams.searchField],
  );
  const { draftFilters, setDraftFilter, applyColumnFilter } =
    useTableColumnFilters(JUDGMENT_LOG_FILTER_KEYS, syncedFilters);

  /** 컬럼 검색 — 해당 키 draft 반영 후 searchField 배열로 API 조회 */
  const handleColumnSearch = (key: string) => {
    const nextFilters = applyColumnFilter(key);
    onColumnFiltersChange(nextFilters);
  };

  const listContents = listData.contents ?? [];
  const totalCount = listData.totalCount ?? 0;
  const currentPage = Number(searchParams.page || listData.page || 1);
  const pageSize = Number(searchParams.size || listData.size || LIST_PAGE_SIZE);

  const displayTotalCount = formatDisplayCount(totalCount, isFetched);

  const handleSortColumn = (columnId: string) => {
    const next = getNextListSort(
      columnId,
      searchParams.sortBy,
      searchParams.sortDirection,
    );
    onSortChange(next.sortBy, next.sortDirection);
  };

  const handleExport = () => {
    exportDecisionLogs(buildDecisionLogExportParams(searchParams));
  };

  const handleDetail = (item: GetSpecialsDecisionLogsFormContents) => {
    if (!item.id) return;

    const state: DecisionLogLocationState = { decisionLog: item };
    goToNavigation(`significant/judgment-log/detail/${item.id}`, state, false);
  };

  const renderRow = (
    item: GetSpecialsDecisionLogsFormContents,
    index: number,
  ) => {
    if (!item.id) return null;

    const rowNo = getTableRowNumber({
      index,
      page: currentPage,
      pageSize,
      totalCount,
      sortBy: searchParams.sortBy,
      sortDirection: searchParams.sortDirection,
    });

    return (
      <tr key={item.id} className='pointer' onClick={() => handleDetail(item)}>
        <td>{rowNo}</td>
        <td className='t-left'>{item.logId ?? '-'}</td>
        <td className='t-left'>{item.content ?? '-'}</td>
        <td className='t-left'>{item.inv ?? '-'}</td>
        <td>{item.author ?? '-'}</td>
        <td>{formatCreatedAt(item.createdAt)}</td>
      </tr>
    );
  };

  return (
    <section className='contents_sec maxw-1200px'>
      <div className='contents_header'>
        <p className='c_header_title'>판단로그 목록</p>
        <div className='flex_row_center g-10px'>
          <TotalBtn
            btnText='엑셀 다운로드'
            className='line down plr-12px'
            onClick={handleExport}
            disabled={isExportPending}
          />
        </div>
      </div>
      <div className='contents_sec_main'>
        <div className='search_result mb-20px'>
          검색 결과 <b>{displayTotalCount}</b>건
        </div>
        <div className='table_wrap table_border mb-20px'>
          <table className='my_table minw-670px'>
            <colgroup>
              <col style={{ width: '70px' }} />
              <col style={{ width: '13.7%' }} />
              <col style={{ width: '41%' }} />
              <col style={{ width: '17.2%' }} />
              <col style={{ width: '10.3%' }} />
              <col style={{ width: '12%' }} />
            </colgroup>
            <thead>
              <tr>
                <th className='pointer' onClick={() => handleSortColumn('id')}>
                  No.
                  <div
                    className={getListSortClass(
                      'id',
                      searchParams.sortBy,
                      searchParams.sortDirection,
                    )}
                  />
                </th>
                <th
                  className='pointer'
                  onClick={() => handleSortColumn('logId')}
                >
                  판단로그 ID
                  <div
                    className={getListSortClass(
                      'logId',
                      searchParams.sortBy,
                      searchParams.sortDirection,
                    )}
                  />
                </th>
                <th
                  className='pointer'
                  onClick={() => handleSortColumn('content')}
                >
                  내용
                  <div
                    className={getListSortClass(
                      'content',
                      searchParams.sortBy,
                      searchParams.sortDirection,
                    )}
                  />
                </th>
                <th className='pointer' onClick={() => handleSortColumn('inv')}>
                  관련 INV
                  <div
                    className={getListSortClass(
                      'inv',
                      searchParams.sortBy,
                      searchParams.sortDirection,
                    )}
                  />
                </th>
                <th
                  className='pointer'
                  onClick={() => handleSortColumn('author')}
                >
                  작성자
                  <div
                    className={getListSortClass(
                      'author',
                      searchParams.sortBy,
                      searchParams.sortDirection,
                    )}
                  />
                </th>
                <th
                  className='pointer'
                  onClick={() => handleSortColumn('createdAt')}
                >
                  작성일자
                  <div
                    className={getListSortClass(
                      'createdAt',
                      searchParams.sortBy,
                      searchParams.sortDirection,
                    )}
                  />
                </th>
              </tr>
              <TableColumnFilterRow
                columns={JUDGMENT_LOG_FILTER_COLUMNS}
                values={draftFilters}
                onChange={setDraftFilter}
                onSearch={handleColumnSearch}
              />
            </thead>
            <tbody>
              {listContents.length === 0 && isFetched && (
                <EmptyTr colSpan={6} msg='데이터 자료가 없습니다.' />
              )}
              {listContents.map(renderRow)}
            </tbody>
          </table>
        </div>
        <div className='contents_bottom_wrap'>
          <PaginationMain totalCount={totalCount} limit={pageSize} />
        </div>
      </div>
    </section>
  );
};

export default List;
