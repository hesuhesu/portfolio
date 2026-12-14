/**
 * @file 승인 로그 페이지 공통 유틸
 * @description 검색 기본값·목록 정규화·표시 포맷
 * @apis GET /api/critical/log
 */
import dayjs from 'dayjs';
import { formatDisplayDate } from '../../../../common/utils/format';
import {
  defaultGetCriticalLogApiForm,
  type GetCriticalLogApiForm,
  type GetCriticalLogForm,
} from '../../../../interfaces/요청로그관련';

export const LIST_PAGE_SIZE = 10;

/** 기간 기본값 — 오늘부터 과거 2년 */
const buildDefaultDateRange = () => ({
  startDate: dayjs().subtract(2, 'year').format('YYYY-MM-DD'),
  endDate: dayjs().format('YYYY-MM-DD'),
});

export const buildDefaultSearchParams = (): GetCriticalLogApiForm => ({
  ...defaultGetCriticalLogApiForm,
  ...buildDefaultDateRange(),
  page: '1',
  size: String(LIST_PAGE_SIZE),
});

export const EMPTY_LIST: GetCriticalLogForm = {
  contents: [],
  totalCount: 0,
  page: 1,
  size: LIST_PAGE_SIZE,
  totalPage: 0,
  last: true,
};

/** useGetCriticalLog select가 배열만 반환할 수 있어 목록 형태로 통일 */
export const normalizeCriticalLogList = (raw: unknown): GetCriticalLogForm => {
  if (!raw || Array.isArray(raw)) return EMPTY_LIST;
  return raw as GetCriticalLogForm;
};

export const formatRequestDate = (requestDate?: string) =>
  formatDisplayDate(requestDate);

export const formatCreatedAt = (createdAt?: string) =>
  formatDisplayDate(createdAt);
