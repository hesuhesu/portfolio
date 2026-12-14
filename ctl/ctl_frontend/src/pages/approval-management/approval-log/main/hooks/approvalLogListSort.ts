/**
 * @file 승인 로그 목록 테이블 ↔ GET /api/critical/log sortBy/sortDirection
 * @see common/utils/tableSort.ts
 */

export {
  getTableSortClass as getApprovalLogListSortClass,
  getNextTableSort as getNextApprovalLogListSort,
} from '../../../../../common/utils/tableSort';

export type ApprovalLogListSortBy =
  | 'id'
  | 'invoiceNo'
  | 'billOfLandingNumber'
  | 'companyName'
  | 'requesterName'
  | 'approverName'
  | 'requestDate'
  | 'isEmergency'
  | 'statusBefore'
  | 'statusAfter'
  | 'createdAt';

export type ApprovalLogListSortColumn = {
  id: ApprovalLogListSortBy;
  label: string;
  align?: 'left' | 'right';
};

/** 테이블 헤더 정렬 컬럼 */
export const APPROVAL_LOG_LIST_SORT_COLUMNS: ApprovalLogListSortColumn[] = [
  { id: 'id', label: 'No.' },
  { id: 'isEmergency', label: '긴급' },
  { id: 'billOfLandingNumber', label: 'B/L No.', align: 'left' },
  { id: 'invoiceNo', label: 'Invoice No.', align: 'left' },
  { id: 'companyName', label: '수입자', align: 'left' },
  { id: 'requesterName', label: '요청자' },
  { id: 'approverName', label: '승인자' },
  { id: 'requestDate', label: '요청일자' },
  { id: 'statusBefore', label: '변경 전' },
  { id: 'statusAfter', label: '변경 후' },
  { id: 'createdAt', label: '기록일자' },
];

/** API 기본 정렬 — UI 원본 상태 */
export const APPROVAL_LOG_LIST_DEFAULT_SORT = {
  sortBy: 'id',
  sortDirection: 'DESC',
} as const;
