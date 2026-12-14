/**
 * @file 공통룰 목록 테이블 정렬
 * @see business-management/main/hooks/listSort.ts
 */

export {
  getListSortClass,
  getNextListSort,
} from '../../../business-management/main/hooks/listSort';

export const COMMON_RULE_LIST_SORT_COLUMNS = [
  { id: 'id', label: 'No.' },
  { id: 'condition', label: 'Condition', align: 'left' as const },
  { id: 'riskScore', label: 'RiskScore', align: 'right' as const },
  { id: 'weight', label: 'Weight', align: 'right' as const },
  { id: 'detail', label: '상세', align: 'left' as const },
  { id: 'purpose', label: '목적', align: 'left' as const },
] as const;

export type CommonRuleListSortBy =
  (typeof COMMON_RULE_LIST_SORT_COLUMNS)[number]['id'];
