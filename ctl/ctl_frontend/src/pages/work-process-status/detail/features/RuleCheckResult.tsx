import { useMemo, useState } from 'react';
import EmptyTr from '../../../../common/components/empty/EmptyTr';
import TableColumnFilterRow, {
  buildTableFilterColumns,
} from '../../../../common/components/table/TableColumnFilterRow';
import { useTableColumnFilters } from '../../../../common/hooks/useTableColumnFilters';
import { filterRowsByColumnFilters } from '../../../../common/utils/filterRowsByColumnFilters';
import { formatNumberComma } from '../../../../common/utils/format';
import { GetProgressIdDetailFormRuleDecisions } from '../../../../interfaces/업무진행현황';
import {
  calcWorkProgressRuleScores,
  formatApprovalWeightedSumDisplay,
} from '../hooks/workProgressRuleScores';
import {
  formatProgressRuleDecisionLabel,
  getNextWorkProgressRuleDecisionSort,
  getWorkProgressRuleDecisionSortClass,
  sortWorkProgressRuleDecisionItems,
  WORK_PROGRESS_RULE_DECISION_SORT_COLUMNS,
  WorkProgressRuleDecisionSortBy,
} from '../hooks/workProgressRuleDecisionSort';

const FILTER_COLUMNS = buildTableFilterColumns(
  WORK_PROGRESS_RULE_DECISION_SORT_COLUMNS,
);
const FILTER_KEYS = FILTER_COLUMNS.map((column) => column.key);

const formatScoreCell = (value?: number) => {
  if (value === null || value === undefined) {
    return '-';
  }
  return formatNumberComma(value);
};

const RuleCheckResult = ({
  ruleDecisions,
  isLoading,
  title = 'Rule별 판정 결과',
}: {
  ruleDecisions?: GetProgressIdDetailFormRuleDecisions;
  isLoading?: boolean;
  title?: string;
}) => {
  const data = ruleDecisions;

  const [sortBy, setSortBy] = useState<WorkProgressRuleDecisionSortBy | ''>('');
  const [sortDirection, setSortDirection] = useState<'ASC' | 'DESC' | ''>('');
  const { draftFilters, setDraftFilter, applyColumnFilter, appliedFilters } =
    useTableColumnFilters(FILTER_KEYS);

  const sortedItems = useMemo(
    () =>
      sortWorkProgressRuleDecisionItems(
        data?.items ?? [],
        sortBy,
        sortDirection,
      ),
    [data?.items, sortBy, sortDirection],
  );

  // 클라이언트 필터: 상세 페이지 로컬 데이터 → 다중 컬럼 AND
  const visibleItems = useMemo(
    () => filterRowsByColumnFilters(sortedItems, appliedFilters),
    [sortedItems, appliedFilters],
  );

  const ruleScores = useMemo(
    () => calcWorkProgressRuleScores(data?.items),
    [data?.items],
  );
  const weightedSumDisplay = formatApprovalWeightedSumDisplay(
    ruleScores.weightedSum,
  );

  const handleSortColumn = (columnId: WorkProgressRuleDecisionSortBy) => {
    const next = getNextWorkProgressRuleDecisionSort(
      columnId,
      sortBy,
      sortDirection,
    );
    setSortBy(next.sortBy);
    setSortDirection(next.sortDirection);
  };

  return (
    <section className='contents_sec'>
      <div className='contents_header'>
        <p className='c_header_title'>{title}</p>
      </div>
      <div className='contents_sec_main'>
        <div className='table_wrap table_border maxh-490px mb-20px'>
          <table className='my_table'>
            <colgroup>
              <col style={{ width: '13.3%' }} />
              <col style={{ width: '47%' }} />
              <col style={{ width: '100px' }} />
              <col style={{ width: '13.3%' }} />
              <col style={{ width: '13.3%' }} />
            </colgroup>
            <thead>
              <tr>
                {WORK_PROGRESS_RULE_DECISION_SORT_COLUMNS.map((column) => (
                  <th
                    key={column.id}
                    className={column.align === 'right' ? 't-right' : undefined}
                    onClick={() => handleSortColumn(column.id)}
                  >
                    {column.label}
                    <div
                      className={getWorkProgressRuleDecisionSortClass(
                        column.id,
                        sortBy,
                        sortDirection,
                      )}
                    />
                  </th>
                ))}
              </tr>
              <TableColumnFilterRow
                columns={FILTER_COLUMNS}
                values={draftFilters}
                onChange={setDraftFilter}
                onSearch={applyColumnFilter}
              />
            </thead>
            <tbody>
              {!isLoading && visibleItems.length === 0 && (
                <EmptyTr
                  colSpan={WORK_PROGRESS_RULE_DECISION_SORT_COLUMNS.length}
                />
              )}
              {visibleItems.map((row) => {
                const decisionDisplay = formatProgressRuleDecisionLabel(
                  row.decision,
                );

                return (
                  <tr key={row.ruleId}>
                    <td>{row.ruleId ?? '-'}</td>
                    <td className='t-left ptb-10px'>
                      {row.condition ?? '-'}
                      {row.detail && (
                        <p className='f-12px t-555 lh-140 mt-2px'>
                          {row.detail}
                        </p>
                      )}
                      {row.reason && (
                        <p className='f-12px t-555 lh-140 mt-2px'>
                          판정 사유: {row.reason}
                        </p>
                      )}
                    </td>
                    <td>
                      {decisionDisplay && (
                        <span className={decisionDisplay.className}>
                          {decisionDisplay.label}
                        </span>
                      )}
                    </td>
                    <td className='t-right'>
                      {formatScoreCell(row.riskScore)}
                    </td>
                    <td className='t-right'>{formatScoreCell(row.weight)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className='table_total_result'>
          <span className='t_total_text'>
            Risk score 합계
            <b>{formatScoreCell(ruleScores.riskScoreSum)}</b>
          </span>
          <span className='t_total_text'>
            가중 합산
            <b>{weightedSumDisplay}</b>
          </span>
        </div>
      </div>
    </section>
  );
};

export default RuleCheckResult;
