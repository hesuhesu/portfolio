/**
 * @file 메인 대시보드 진행중인 업무 유틸
 * @description GET /api/dashboard/works 요청 조립 · 표시 포맷
 */
import dayjs from 'dayjs';
import { resolveApiTableSort } from '../../../../common/utils/tableSort';
import {
  defaultGetDashboardWorksApiForm,
  type GetDashboardWorksApiForm,
  type GetDashboardWorksForm,
} from '../../../../interfaces/대시보드';
import { DASHBOARD_WORKS_DEFAULT_SORT } from './dashboardWorksListSort';

export type DashboardWorksListTab = 'tab1' | 'tab2' | 'tab3';

/** 메인 테이블은 페이지네이션 없음 — 한 번에 표시할 최대 건수(백엔드 기본 size=20) */
export const DASHBOARD_WORKS_LIST_SIZE = 20;

export const buildDefaultDashboardWorksParams = (): GetDashboardWorksApiForm => ({
  ...defaultGetDashboardWorksApiForm,
  isEmergency: '',
  page: '1',
  size: String(DASHBOARD_WORKS_LIST_SIZE),
  sortBy: '',
  sortDirection: '',
});

const normalizeIsEmergency = (value?: boolean | string) => {
  if (value === '' || value === undefined || value === null) return undefined;
  if (value === true || value === 'true') return true;
  if (value === false || value === 'false') return false;
  return undefined;
};

/** 탭·필터 → API query (미입력 값은 제외) */
export const buildDashboardWorksApiParams = (
  form: GetDashboardWorksApiForm,
  activeTab: DashboardWorksListTab = 'tab1',
): GetDashboardWorksApiForm => {
  const resolvedSort = resolveApiTableSort(
    form.sortBy,
    form.sortDirection,
    DASHBOARD_WORKS_DEFAULT_SORT,
  );

  const params: GetDashboardWorksApiForm = {
    page: form.page || '1',
    size: form.size || String(DASHBOARD_WORKS_LIST_SIZE),
    sortBy: resolvedSort.sortBy,
    sortDirection: resolvedSort.sortDirection,
  };

  if (form.degree) params.degree = form.degree;
  if (form.startDate) params.startDate = form.startDate;
  if (form.endDate) params.endDate = form.endDate;
  if (form.billOfLandingNumber?.trim()) {
    params.billOfLandingNumber = form.billOfLandingNumber.trim();
  }

  if (form.status) params.status = form.status;

  // 헤더 컬럼 필터 — 배열 그대로 전달, API 레이어에서 JSON.stringify
  if (Array.isArray(form.searchField) && form.searchField.length > 0) {
    params.searchField = form.searchField;
  }

  // tab2=긴급, tab3=일반(긴급 아님) — 탭이 isEmergency를 고정, tab1만 필터 반영
  if (activeTab === 'tab2') {
    params.isEmergency = true;
  } else if (activeTab === 'tab3') {
    params.isEmergency = false;
  } else {
    const emergency = normalizeIsEmergency(form.isEmergency);
    if (emergency !== undefined) params.isEmergency = emergency;
  }

  return params;
};

export const EMPTY_DASHBOARD_WORKS_LIST: GetDashboardWorksForm = {
  contents: [],
  totalCount: 0,
  page: 1,
  size: DASHBOARD_WORKS_LIST_SIZE,
  totalPage: 0,
  last: true,
};

/** validationDatetime → 상대 시간 + HH:mm */
export const formatValidationDatetimeMain = (validationDatetime?: string) => {
  if (!validationDatetime) {
    return { relative: '-', time: '' };
  }

  const parsed = dayjs(validationDatetime);
  if (!parsed.isValid()) {
    return { relative: '-', time: '' };
  }

  const diffMinutes = dayjs().diff(parsed, 'minute');
  let relative: string;

  if (diffMinutes < 1) relative = '방금 전';
  else if (diffMinutes < 60) relative = `${diffMinutes}분 전`;
  else if (diffMinutes < 60 * 24) {
    relative = `${Math.floor(diffMinutes / 60)}시간 전`;
  } else {
    relative = `${Math.floor(diffMinutes / (60 * 24))}일 전`;
  }

  return {
    relative,
    time: parsed.format('HH:mm:ss'),
  };
};
