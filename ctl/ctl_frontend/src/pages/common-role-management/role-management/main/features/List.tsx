import { useMemo } from 'react';
import TotalBtn from '../../../../../common/components/button/TotalBtn';
import EmptyTr from '../../../../../common/components/empty/EmptyTr';
import { PaginationMain } from '../../../../../common/components/pagination/PaginationMain';
import TableColumnFilterRow, {
  buildTableFilterColumns,
} from '../../../../../common/components/table/TableColumnFilterRow';
import useGoToNavigation from '../../../../../common/hooks/useGoToNavigation';
import { useMenuPermission } from '../../../../../common/hooks/useMenuPermission';
import { useTableColumnFilters } from '../../../../../common/hooks/useTableColumnFilters';
import { formatDisplayCount, formatNumberComma } from '../../../../../common/utils/format';
import { fromSearchField } from '../../../../../common/utils/searchField';
import { getTableRowNumber } from '../../../../../common/utils/tableRowNumber';
import {
  GetRulesApiForm,
  GetRulesForm,
  GetRulesFormContents,
} from '../../../../../interfaces/공통룰관리';
import {
  COMMON_RULE_LIST_SORT_COLUMNS,
  CommonRuleListSortBy,
  getListSortClass,
  getNextListSort,
} from '../../hooks/commonRuleListSort';

const LIST_PAGE_SIZE = 10;
const RULE_FILTER_COLUMNS = buildTableFilterColumns(COMMON_RULE_LIST_SORT_COLUMNS);
const RULE_FILTER_KEYS = RULE_FILTER_COLUMNS.map((column) => column.key);

interface ListProps {
  getRules: GetRulesForm;
  searchParams: GetRulesApiForm;
  isRulesListFetched: boolean;
  onSortChange: (sortBy: string, sortDirection: string) => void;
  /** 헤더 컬럼 필터 → searchField([{key,value}]) */
  onColumnFiltersChange: (filters: Record<string, string>) => void;
}

const List = ({
  getRules,
  searchParams,
  isRulesListFetched,
  onSortChange,
  onColumnFiltersChange,
}: ListProps) => {
  const { canEdit } = useMenuPermission(8);
  const { goToNavigation } = useGoToNavigation();
  const syncedFilters = useMemo(
    () => fromSearchField(searchParams.searchField),
    [searchParams.searchField],
  );
  const { draftFilters, setDraftFilter, applyColumnFilter } =
    useTableColumnFilters(RULE_FILTER_KEYS, syncedFilters);

  /** 컬럼 검색 — 해당 키 draft 반영 후 searchField 배열로 API 조회 */
  const handleColumnSearch = (key: string) => {
    const nextFilters = applyColumnFilter(key);
    onColumnFiltersChange(nextFilters);
  };

  const listContents = getRules?.contents ?? [];
  const totalCount = getRules?.totalCount ?? 0;
  const displayTotalCount = formatDisplayCount(totalCount, isRulesListFetched);
  const listPage = Number(getRules?.page ?? searchParams.page ?? 1);
  const listSize = Number(
    getRules?.size ?? searchParams.size ?? LIST_PAGE_SIZE,
  );

  const handleSortColumn = (columnId: CommonRuleListSortBy) => {
    const next = getNextListSort(
      columnId,
      searchParams.sortBy,
      searchParams.sortDirection,
    );
    onSortChange(next.sortBy, next.sortDirection);
  };

  const handleRegister = () => {
    goToNavigation(
      'common-role-management/role-management/register',
      {},
      false,
    );
  };

  const handleDetail = (row: GetRulesFormContents) => {
    if (row.id == null) return;
    goToNavigation(
      `common-role-management/role-management/detail/${row.id}`,
      {},
      false,
    );
  };

  return (
    <section className='contents_sec'>
      <div className='contents_header'>
        <p className='c_header_title'>룰 목록</p>
        {canEdit && (
          <TotalBtn
            btnText='+ 등록'
            className='color1 plr-12px'
            onClick={handleRegister}
          />
        )}
      </div>
      <div className='contents_sec_main'>
        <div className='search_result mb-20px'>
          검색 결과 <b>{displayTotalCount}</b>건
        </div>
        <div className='table_wrap table_border mb-20px'>
          <table className='my_table'>
            <colgroup>
              <col style={{ width: '70px' }} />
              <col style={{ width: '36%' }} />
              <col style={{ width: '8.9%' }} />
              <col style={{ width: '8.9%' }} />
              <col style={{ width: '21%' }} />
              <col style={{ width: '21%' }} />
            </colgroup>
            <thead>
              <tr>
                {COMMON_RULE_LIST_SORT_COLUMNS.map((column) => (
                  <th
                    key={column.id}
                    className='pointer'
                    onClick={() => handleSortColumn(column.id)}
                  >
                    {column.label}
                    <div
                      className={getListSortClass(
                        column.id,
                        searchParams.sortBy,
                        searchParams.sortDirection,
                      )}
                    />
                  </th>
                ))}
              </tr>
              <TableColumnFilterRow
                columns={RULE_FILTER_COLUMNS}
                values={draftFilters}
                onChange={setDraftFilter}
                onSearch={handleColumnSearch}
              />
            </thead>
            <tbody>
              {listContents.length > 0 ? (
                listContents.map((row, i) => (
                  <tr
                    key={row.id ?? i}
                    className='pointer'
                    onClick={() => handleDetail(row)}
                  >
                    <td>
                      {getTableRowNumber({
                        index: i,
                        page: listPage,
                        pageSize: listSize,
                        totalCount,
                        sortBy: searchParams.sortBy,
                        sortDirection: searchParams.sortDirection,
                      })}
                    </td>
                    <td className='t-left'>{row.condition ?? '-'}</td>
                    <td className='t-right'>
                      {formatNumberComma(row.riskScore)}
                    </td>
                    <td className='t-right'>
                      {formatNumberComma(row.weight)}
                    </td>
                    <td className='t-left'>{row.detail ?? '-'}</td>
                    <td className='t-left'>{row.purpose ?? '-'}</td>
                  </tr>
                ))
              ) : (
                <EmptyTr colSpan={6} />
              )}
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
