/**
 * @file 판단로그(특이사항) 페이지 공통 유틸
 * @description 검색 기본값·목록 정규화·표시 포맷
 * @apis GET /api/specials/decision-logs
 */
import dayjs from 'dayjs';
import { formatDisplayDate } from '../../../../common/utils/format';
import {
  defaultGetSpecialsDecisionLogsApiForm,
  type GetSpecialsDecisionLogsApiForm,
  type GetSpecialsDecisionLogsForm,
  type GetSpecialsDecisionLogsFormContents,
} from '../../../../interfaces/판단로그';

export const DECISION_LOGS_QUERY_KEY = 'getSpecialsDecisionLogs';

export const LIST_PAGE_SIZE = 10;

export const buildDefaultSearchParams = (): GetSpecialsDecisionLogsApiForm => ({
  ...defaultGetSpecialsDecisionLogsApiForm,
  startDate: dayjs().subtract(1, 'month').format('YYYY-MM-DD'),
  endDate: dayjs().format('YYYY-MM-DD'),
  page: '1',
  size: String(LIST_PAGE_SIZE),
});

export const EMPTY_LIST: GetSpecialsDecisionLogsForm = {
  contents: [],
  totalCount: 0,
  page: 1,
  size: LIST_PAGE_SIZE,
  totalPage: 0,
  last: true,
};

/** useGet select 가 빈 배열을 줄 수 있어 목록 형태로 통일 */
export const normalizeListResult = (raw: unknown): GetSpecialsDecisionLogsForm => {
  if (!raw || Array.isArray(raw)) return EMPTY_LIST;
  return raw as GetSpecialsDecisionLogsForm;
};

export const formatCreatedAt = (createdAt?: string) =>
  formatDisplayDate(createdAt);

export type DecisionLogLocationState = {
  decisionLog?: GetSpecialsDecisionLogsFormContents;
};
