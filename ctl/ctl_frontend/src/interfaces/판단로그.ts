import dayjs from 'dayjs';
import type { SearchFieldItem } from '../common/utils/searchField';

/**
 * 판단로그 목록 조회 - 요청
 * GET /api/specials/decision-logs
 */
export interface GetSpecialsDecisionLogsApiForm {
  startDate?: string;
  endDate?: string;
  searchKeyword?: string;
  page?: string;
  size?: string;
  sortBy?: string;
  sortDirection?: string;
  /** 컬럼별 다중 필터 (AND). API 전송 시 JSON 문자열로 직렬화 */
  searchField?: SearchFieldItem[];
}

export const defaultGetSpecialsDecisionLogsApiForm: GetSpecialsDecisionLogsApiForm =
  {
    startDate: '',
    endDate: '',
    searchKeyword: '',
    page: '',
    size: '',
    sortBy: '',
    sortDirection: '',
    searchField: [],
  };

/**
 * 판단로그 목록 엑셀 추출 - 요청
 * GET /api/specials/decision-logs/export
 */
export interface GetSpecialsDecisionLogsExportApiForm {
  startDate?: string;
  endDate?: string;
  searchKeyword?: string;
  sortBy?: string;
  sortDirection?: string;
}

export const defaultGetSpecialsDecisionLogsExportApiForm: GetSpecialsDecisionLogsExportApiForm =
  {
    startDate: '',
    endDate: '',
    searchKeyword: '',
    sortBy: '',
    sortDirection: '',
  };

/**
 * 판단로그 목록 엑셀 추출 - 응답
 * GET /api/specials/decision-logs/export
 */
export interface GetSpecialsDecisionLogsExportForm {}

/**
 * 판단로그 목록 조회 - 응답
 * GET /api/specials/decision-logs
 */
export interface GetSpecialsDecisionLogsForm {
  contents?: GetSpecialsDecisionLogsFormContents[];
  page?: number;
  size?: number;
  offset?: number;
  totalCount?: number;
  totalPage?: number;
  last?: boolean;
}
export interface GetSpecialsDecisionLogsFormContentsCompany {
  id?: number;
  name?: string;
  code?: string;
}

export interface GetSpecialsDecisionLogsFormContents {
  id?: number;
  logId?: string;
  inv?: string;
  content?: string;
  author?: string;
  createdAt?: string;
  company?: GetSpecialsDecisionLogsFormContentsCompany;
}

/**
 * 판단로그 상세 조회 - 요청
 * GET /api/specials/decision-logs/{id}
 */
export interface GetSpecialsDecisionLogsIdApiForm {
  id: string | number | null;
}

export const defaultGetSpecialsDecisionLogsIdApiForm: GetSpecialsDecisionLogsIdApiForm =
  {
    id: '',
  };

/**
 * 판단로그 상세 조회 - 응답
 * GET /api/specials/decision-logs/{id}
 */
export interface GetSpecialsDecisionLogsIdForm {
  id?: number;
  logId?: string;
  inv?: string;
  content?: string;
  author?: string;
  createdAt?: string;
  updatedAt?: string;
  company?: GetSpecialsDecisionLogsIdFormCompany;
  createdBy?: GetSpecialsDecisionLogsIdFormCreatedBy;
  updatedBy?: GetSpecialsDecisionLogsIdFormUpdatedBy;
}
export interface GetSpecialsDecisionLogsIdFormCompany {
  id?: number;
  name?: string;
  code?: string;
}

export interface GetSpecialsDecisionLogsIdFormCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface GetSpecialsDecisionLogsIdFormUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}
