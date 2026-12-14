/**
 * @file 최종 결과지 목록 테이블 ↔ GET /api/results sortBy/sortDirection
 * @see common/utils/tableSort.ts
 */

export {
  getTableSortClass as getFinalResultsListSortClass,
  getNextTableSort as getNextFinalResultsListSort,
} from '../../../../../common/utils/tableSort';

export type FinalResultsListSortBy =
  | 'id'
  | 'invoiceNo'
  | 'url'
  | 'createdAt';

export type FinalResultsListSortColumn = {
  id: FinalResultsListSortBy;
  label: string;
  align?: 'left' | 'right' | 'center';
};

/** 테이블 헤더 정렬 컬럼 */
export const FINAL_RESULTS_LIST_SORT_COLUMNS: FinalResultsListSortColumn[] = [
  { id: 'id', label: 'No.' },
  { id: 'invoiceNo', label: 'Invoice No.', align: 'left' },
  { id: 'url', label: '결과 파일' },
  { id: 'createdAt', label: '생성일시' },
];

/** API 기본 정렬 — UI 원본 상태 */
export const FINAL_RESULTS_LIST_DEFAULT_SORT = {
  sortBy: 'createdAt',
  sortDirection: 'DESC',
} as const;
