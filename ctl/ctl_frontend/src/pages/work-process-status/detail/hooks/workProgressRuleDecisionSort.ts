import { GetProgressIdDetailFormRuleDecisionsItems } from '../../../../interfaces/업무진행현황';
import {
  getNextTableSort,
  getTableSortClass,
} from '../../../../common/utils/tableSort';

export type WorkProgressRuleDecisionSortBy =
  | 'ruleId'
  | 'condition'
  | 'decision'
  | 'riskScore'
  | 'weight';

export type WorkProgressRuleDecisionSortColumn = {
  id: WorkProgressRuleDecisionSortBy;
  label: string;
  align?: 'left' | 'right';
};

export const WORK_PROGRESS_RULE_DECISION_SORT_COLUMNS: WorkProgressRuleDecisionSortColumn[] =
  [
    { id: 'ruleId', label: 'Rule' },
    { id: 'condition', label: '검증 조건', align: 'left' },
    { id: 'decision', label: '판정' },
    { id: 'riskScore', label: 'score', align: 'right' },
    { id: 'weight', label: '가중치', align: 'right' },
  ];

const parseRuleIdNumber = (ruleId?: string): number => {
  const matched = ruleId?.match(/(\d+)/);
  return matched ? Number(matched[1]) : Number.MAX_SAFE_INTEGER;
};

const compareString = (a?: string, b?: string) =>
  (a ?? '').localeCompare(b ?? '', 'ko', { numeric: true });

const compareDecision = (a?: string, b?: string) => compareString(a, b);

const compareNumber = (a?: number, b?: number) => (a ?? 0) - (b ?? 0);

const compareItems = (
  a: GetProgressIdDetailFormRuleDecisionsItems,
  b: GetProgressIdDetailFormRuleDecisionsItems,
  sortBy: WorkProgressRuleDecisionSortBy,
): number => {
  switch (sortBy) {
    case 'ruleId':
      return (
        parseRuleIdNumber(a.ruleId) - parseRuleIdNumber(b.ruleId) ||
        compareString(a.ruleId, b.ruleId)
      );
    case 'condition':
      return compareString(a.condition, b.condition);
    case 'decision':
      return compareDecision(a.decision, b.decision);
    case 'riskScore':
      return compareNumber(a.riskScore, b.riskScore);
    case 'weight':
      return compareNumber(a.weight, b.weight);
    default:
      return 0;
  }
};

export const getWorkProgressRuleDecisionSortClass = getTableSortClass;

export const getNextWorkProgressRuleDecisionSort = (
  columnId: WorkProgressRuleDecisionSortBy,
  sortBy?: string,
  sortDirection?: string,
) => getNextTableSort(columnId, sortBy, sortDirection);

/** 클라이언트 정렬 — 미지정 시 ruleId ASC */
export const sortWorkProgressRuleDecisionItems = (
  items: GetProgressIdDetailFormRuleDecisionsItems[],
  sortBy?: WorkProgressRuleDecisionSortBy | '',
  sortDirection?: 'ASC' | 'DESC' | '',
): GetProgressIdDetailFormRuleDecisionsItems[] => {
  const resolvedSortBy: WorkProgressRuleDecisionSortBy = sortBy || 'ruleId';
  const resolvedDirection = sortBy ? sortDirection || 'ASC' : 'ASC';
  const directionMultiplier = resolvedDirection === 'ASC' ? 1 : -1;

  return [...items].sort(
    (a, b) =>
      compareItems(a, b, resolvedSortBy) * directionMultiplier ||
      compareItems(a, b, 'ruleId'),
  );
};

export const formatProgressRuleDecisionLabel = (
  decision?: string,
): { label: string; className: string } | null => {
  if (decision === 'IN_RANGE') {
    return { label: '정상', className: 'status dot green' };
  }
  if (decision === 'OUT_OF_RANGE') {
    return { label: '오류', className: 'status dot red2' };
  }
  return null;
};
