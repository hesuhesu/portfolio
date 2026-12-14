import { ALL_SELECT_OPTION } from '../../../../common/utils/selectOptionUtils';

/** 위험도 등급 필터 — 전체 + D0~D3 */
export const WORK_PROGRESS_DEGREE_OPTIONS = [
  ALL_SELECT_OPTION,
  { value: 'D0', label: 'D0' },
  { value: 'D1', label: 'D1' },
  { value: 'D2', label: 'D2' },
  { value: 'D3', label: 'D3' },
];

/** 상태 필터 — 전체 + 업무 진행 상태 */
export const WORK_PROGRESS_STATUS_OPTIONS = [
  ALL_SELECT_OPTION,
  { value: 'WAITING', label: '검토 대기' },
  { value: 'COMPLETE', label: '승인 완료' },
  { value: 'AUTO', label: '자동 처리' },
  { value: 'REQUEST', label: '승인 요청' },
];
