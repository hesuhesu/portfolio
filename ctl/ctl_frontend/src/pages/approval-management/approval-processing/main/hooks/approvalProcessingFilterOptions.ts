import { ALL_SELECT_OPTION } from '../../../../../common/utils/selectOptionUtils';

/** 위험도 등급 필터 — 전체 + D0~D3 */
export const APPROVAL_DEGREE_OPTIONS = [
  ALL_SELECT_OPTION,
  { value: 'D0', label: 'D0' },
  { value: 'D1', label: 'D1' },
  { value: 'D2', label: 'D2' },
  { value: 'D3', label: 'D3' },
];

/** 상태 필터 — 승인 처리 화면 노출 상태만 */
export const APPROVAL_STATUS_OPTIONS = [
  ALL_SELECT_OPTION,
  { value: 'WAITING', label: '대기' },
  { value: 'REQUEST', label: '승인 요청' },
  { value: 'COMPLETE', label: '승인 완료' },
];
