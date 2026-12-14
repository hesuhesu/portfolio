import { ALL_SELECT_OPTION } from '../../../../common/utils/selectOptionUtils';

/** 등급 필터 — 전체 + D0~D3 */
export const DASHBOARD_WORKS_DEGREE_OPTIONS = [
  ALL_SELECT_OPTION,
  { value: 'D0', label: 'D0' },
  { value: 'D1', label: 'D1' },
  { value: 'D2', label: 'D2' },
  { value: 'D3', label: 'D3' },
];

/** 승인 상태 필터 */
export const DASHBOARD_WORKS_STATUS_OPTIONS = [
  ALL_SELECT_OPTION,
  { value: 'REQUEST', label: '승인 요청' },
  { value: 'WAITING', label: '승인 대기' },
  { value: 'COMPLETE', label: '승인 완료' },
  { value: 'AUTO', label: '자동 처리' },
];

/** 긴급 여부 필터 */
export const DASHBOARD_WORKS_EMERGENCY_OPTIONS = [
  ALL_SELECT_OPTION,
  { value: 'true', label: '긴급' },
  { value: 'false', label: '대기' },
];
