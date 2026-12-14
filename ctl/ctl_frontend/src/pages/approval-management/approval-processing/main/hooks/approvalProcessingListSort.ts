/**
 * @file 승인 문서 목록 테이블 ↔ GET /api/approval/documents sortBy/sortDirection 매핑
 * @see ApprovalDocumentListSortColumns.java
 * @see common/utils/tableSort.ts
 */

export {
  getTableSortClass as getApprovalListSortClass,
  getNextTableSort as getNextApprovalListSort,
} from '../../../../../common/utils/tableSort';

export type ApprovalListSortBy =
  | 'id'
  | 'isEmergency'
  | 'invoiceNo'
  | 'billOfLandingNumber'
  | 'degree'
  | 'totalRuleCount'
  | 'outOfRangeRuleCount'
  | 'requestDate'
  | 'status';

export type ApprovalListSortColumn = {
  id: ApprovalListSortBy;
  label: string;
  align?: 'left' | 'right';
};

/** 테이블 헤더 정렬 컬럼 */
export const APPROVAL_LIST_SORT_COLUMNS: ApprovalListSortColumn[] = [
  { id: 'id', label: 'No.' },
  { id: 'isEmergency', label: '긴급' },
  { id: 'invoiceNo', label: 'Invoice No', align: 'left' },
  { id: 'billOfLandingNumber', label: 'B/L No', align: 'left' },
  { id: 'degree', label: '등급' },
  { id: 'totalRuleCount', label: '가중합산', align: 'right' },
  { id: 'outOfRangeRuleCount', label: '이탈 Rule', align: 'right' },
  { id: 'requestDate', label: '요청일자' },
  { id: 'status', label: '상태' },
];

/** API 기본 정렬 — UI 원본 상태 */
export const APPROVAL_LIST_DEFAULT_SORT = {
  sortBy: 'id',
  sortDirection: 'DESC',
} as const;
