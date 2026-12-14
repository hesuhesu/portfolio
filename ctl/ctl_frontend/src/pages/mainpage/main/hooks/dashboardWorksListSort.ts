/**
 * @file 메인 대시보드 진행중인 업무 목록 정렬
 * @description GET /api/dashboard/works sortBy/sortDirection 매핑
 * @see common/utils/tableSort.ts
 */

export {
  getTableSortClass as getDashboardWorksListSortClass,
  getNextTableSort as getNextDashboardWorksListSort,
} from '../../../../common/utils/tableSort';

export type DashboardWorksListSortBy =
  | 'degree'
  | 'status'
  | 'billOfLandingNumber'
  | 'reviewNeededCount'
  | 'isEmergency'
  | 'uploaderName'
  | 'riskScore'
  | 'validationDatetime';

export type DashboardWorksListSortColumn = {
  id: DashboardWorksListSortBy;
  label: string;
};

export const DASHBOARD_WORKS_LIST_SORT_COLUMNS: DashboardWorksListSortColumn[] =
  [
    { id: 'degree', label: '등급' },
    { id: 'status', label: '승인 상태' },
    { id: 'billOfLandingNumber', label: 'B/L NUMBER' },
    { id: 'reviewNeededCount', label: '검토필요(건수)' },
    { id: 'isEmergency', label: '긴급 여부' },
    { id: 'uploaderName', label: '담당자' },
    { id: 'riskScore', label: 'RISK SCORE' },
    { id: 'validationDatetime', label: '등록 시간' },
  ];

/** API 기본 정렬 — UI 원본 상태 */
export const DASHBOARD_WORKS_DEFAULT_SORT = {
  sortBy: 'validationDatetime',
  sortDirection: 'DESC',
} as const;
