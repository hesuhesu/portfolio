/**
 * @file 업무 진행 현황 목록 테이블 ↔ GET /api/progress sortBy/sortDirection 매핑
 * @see WorkProgressListSortColumns.java — 단일 컬럼 ORDER BY
 * @see common/utils/tableSort.ts
 */

export {
  getTableSortClass as getWorkProgressListSortClass,
  getNextTableSort as getNextWorkProgressListSort,
} from '../../../../common/utils/tableSort';

export type WorkProgressListSortBy =
  | 'id'
  | 'invoiceNo'
  | 'billOfLandingNumber'
  | 'companyName'
  | 'riskScore'
  | 'degree'
  | 'status'
  | 'isEmergency'
  | 'validationDatetime';

export type WorkProgressListSortColumn = {
  id: WorkProgressListSortBy;
  label: string;
  align?: 'left' | 'right';
};

/** 테이블 헤더 정렬 컬럼 (No. → id) */
export const WORK_PROGRESS_LIST_SORT_COLUMNS: WorkProgressListSortColumn[] = [
  { id: 'id', label: 'No.' },
  { id: 'invoiceNo', label: 'Invoice No.', align: 'left' },
  { id: 'billOfLandingNumber', label: 'B/L No.', align: 'left' },
  { id: 'companyName', label: '수입자', align: 'left' },
  { id: 'riskScore', label: 'Risk Score', align: 'right' },
  { id: 'degree', label: '등급' },
  { id: 'status', label: '상태' },
  { id: 'isEmergency', label: '긴급' },
  { id: 'validationDatetime', label: '검증일' },
];
