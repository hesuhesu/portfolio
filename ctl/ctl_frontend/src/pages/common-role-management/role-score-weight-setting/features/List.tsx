import { useEffect, useMemo, useState } from 'react';
import TotalBtn from '../../../../common/components/button/TotalBtn';
import EmptyTr from '../../../../common/components/empty/EmptyTr';
import { PaginationMain } from '../../../../common/components/pagination/PaginationMain';
import TableColumnFilterRow, {
  buildTableFilterColumns,
} from '../../../../common/components/table/TableColumnFilterRow';
import { useTableColumnFilters } from '../../../../common/hooks/useTableColumnFilters';
import { formatDisplayCount } from '../../../../common/utils/format';
import { fromSearchField } from '../../../../common/utils/searchField';
import { getTableRowNumber } from '../../../../common/utils/tableRowNumber';
import { usePutRulesRiskWeights } from '../../../../hooks/공통룰관리/usePutRulesRiskWeights';
import {
  GetRulesApiForm,
  GetRulesForm,
  GetRulesFormContents,
  PutRulesRiskWeightsApiFormItems,
} from '../../../../interfaces/공통룰관리';
import {
  getListSortClass,
  getNextListSort,
} from '../../role-management/hooks/commonRuleListSort';

const LIST_PAGE_SIZE = 10;

const SCORE_WEIGHT_SORT_COLUMNS = [
  { id: 'id', label: 'No.' },
  { id: 'ruleId', label: 'Rule_ID' },
  { id: 'condition', label: '검증 조건', align: 'left' as const },
  { id: 'riskScore', label: 'Risk score', align: 'right' as const },
  { id: 'weight', label: '가중치', align: 'right' as const },
] as const;

const FILTER_COLUMNS = buildTableFilterColumns(SCORE_WEIGHT_SORT_COLUMNS);
const FILTER_KEYS = FILTER_COLUMNS.map((column) => column.key);

type ScoreWeightSortBy = (typeof SCORE_WEIGHT_SORT_COLUMNS)[number]['id'];

type ScoreWeightRow = {
  riskScore: string;
  weight: string;
};

const buildRowKey = (row: GetRulesFormContents) => String(row.id ?? '');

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
  const [draftRows, setDraftRows] = useState<Record<string, ScoreWeightRow>>(
    {},
  );
  const { mutate: putRiskWeights, isPending } = usePutRulesRiskWeights(1);
  const syncedFilters = useMemo(
    () => fromSearchField(searchParams.searchField),
    [searchParams.searchField],
  );
  const { draftFilters, setDraftFilter, applyColumnFilter } =
    useTableColumnFilters(FILTER_KEYS, syncedFilters);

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

  const contentsKey = useMemo(
    () =>
      listContents
        .map((row) => `${row.id}:${row.riskScore ?? ''}:${row.weight ?? ''}`)
        .join('|'),
    [listContents],
  );

  // API 응답 → 편집용 draft 동기화
  useEffect(() => {
    const next: Record<string, ScoreWeightRow> = {};
    listContents.forEach((row) => {
      const key = buildRowKey(row);
      if (!key) return;
      next[key] = {
        riskScore: row.riskScore != null ? String(row.riskScore) : '',
        weight: row.weight != null ? String(row.weight) : '',
      };
    });
    setDraftRows(next);
  }, [contentsKey, listContents]);

  const handleSortColumn = (columnId: ScoreWeightSortBy) => {
    const next = getNextListSort(
      columnId,
      searchParams.sortBy,
      searchParams.sortDirection,
    );
    onSortChange(next.sortBy, next.sortDirection);
  };

  const handleFieldChange = (
    row: GetRulesFormContents,
    field: keyof ScoreWeightRow,
    value: string,
  ) => {
    const key = buildRowKey(row);
    if (!key) return;
    setDraftRows((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        [field]: value,
      },
    }));
  };

  const handleSave = () => {
    const changedItems: PutRulesRiskWeightsApiFormItems[] = [];

    listContents.forEach((row) => {
      const key = buildRowKey(row);
      const draft = draftRows[key];
      if (!key || !draft) return;

      const origScore = row.riskScore != null ? String(row.riskScore) : '';
      const origWeight = row.weight != null ? String(row.weight) : '';

      if (draft.riskScore !== origScore || draft.weight !== origWeight) {
        changedItems.push({
          id: key,
          riskScore: draft.riskScore,
          weight: draft.weight,
        });
      }
    });

    if (changedItems.length === 0) return;

    putRiskWeights({ items: changedItems });
  };

  const scoreWeightColumns = SCORE_WEIGHT_SORT_COLUMNS;

  return (
    <section className='contents_sec'>
      <div className='contents_header'>
        <p className='c_header_title'>룰 목록</p>
      </div>
      <div className='contents_sec_main'>
        <div className='search_result mb-20px'>
          검색 결과 <b>{displayTotalCount}</b>건
        </div>
        <div className='table_wrap table_border mb-20px'>
          <table className='my_table'>
            <colgroup>
              <col style={{ width: '70px' }} />
              <col style={{ width: '19%' }} />
              <col style={{ width: '51%' }} />
              <col style={{ width: '12.8%' }} />
              <col style={{ width: '12.8%' }} />
            </colgroup>
            <thead>
              <tr>
                {scoreWeightColumns.map((column) => (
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
                columns={FILTER_COLUMNS}
                values={draftFilters}
                onChange={setDraftFilter}
                onSearch={handleColumnSearch}
              />
            </thead>
            <tbody>
              {listContents.length > 0 ? (
                listContents.map((row, i) => {
                  const key = buildRowKey(row);
                  const draft = draftRows[key];

                  return (
                    <tr key={row.id ?? i}>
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
                      <td className='t-left'>{row.ruleId ?? '-'}</td>
                      <td className='t-left'>{row.condition ?? '-'}</td>
                      <td>
                        <input
                          type='number'
                          className='my_input'
                          value={draft?.riskScore ?? ''}
                          onChange={(e) =>
                            handleFieldChange(row, 'riskScore', e.target.value)
                          }
                        />
                      </td>
                      <td>
                        <input
                          type='text'
                          className='my_input'
                          value={draft?.weight ?? ''}
                          onChange={(e) =>
                            handleFieldChange(row, 'weight', e.target.value)
                          }
                        />
                      </td>
                    </tr>
                  );
                })
              ) : (
                <EmptyTr colSpan={5} />
              )}
            </tbody>
          </table>
        </div>
        <div className='main_foot_sec'>
          <div className='lef' />
          <div className='contents_bottom_wrap'>
            <PaginationMain totalCount={totalCount} limit={listSize} />
          </div>
          <div className='right'>
            <TotalBtn
              btnText='저장'
              className='color1'
              disabled={isPending}
              onClick={handleSave}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default List;
