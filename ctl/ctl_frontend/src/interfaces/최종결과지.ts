import dayjs from 'dayjs';
import type { SearchFieldItem } from '../common/utils/searchField';

/**
 * 최종 결과지 목록 조회 - 요청
 * GET /api/results
 */
export interface GetResultsApiForm {
  page?: string;
  size?: string;
  sortBy?: string;
  sortDirection?: string;
  startDate?: string;
  endDate?: string;
  searchKeyword?: string;
  /** 컬럼별 다중 필터 (AND). API 전송 시 JSON 문자열로 직렬화 */
  searchField?: SearchFieldItem[];
}

/** 기간 기본값 — 오늘부터 과거 2년 */
const buildDefaultDateRange = () => ({
  startDate: dayjs().subtract(2, 'year').format('YYYY-MM-DD'),
  endDate: dayjs().format('YYYY-MM-DD'),
});

export const defaultGetResultsApiForm: GetResultsApiForm = {
  page: '1',
  size: '10',
  sortBy: 'createdAt',
  sortDirection: 'DESC',
  searchKeyword: '',
  searchField: [],
  ...buildDefaultDateRange(),
};

/**
 * 최종 결과지 목록 조회 - 응답
 * GET /api/results
 */
export interface GetResultsForm {
  contents?: GetResultsFormContents[];
  page?: number;
  size?: number;
  offset?: number;
  totalCount?: number;
  totalPage?: number;
  last?: boolean;
}

export interface GetResultsFormContents {
  id?: number;
  progressStatusId?: number;
  invoiceNo?: string;
  url?: string;
  createdAt?: string;
}
