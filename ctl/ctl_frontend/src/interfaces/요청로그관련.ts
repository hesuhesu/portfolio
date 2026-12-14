import dayjs from 'dayjs';
import type { SearchFieldItem } from '../common/utils/searchField';

/**
 * 팀장/본부장 결재자 승인 요청 로그 목록 조회 - 요청
 * GET /api/critical/log
 */
export interface GetCriticalLogApiForm {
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

export const defaultGetCriticalLogApiForm: GetCriticalLogApiForm = {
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
 * 팀장/본부장 결재자 승인 요청 로그 목록 조회 - 응답
 * GET /api/critical/log
 */
export interface GetCriticalLogForm {
  contents?: GetCriticalLogFormContents[];
  page?: number;
  size?: number;
  offset?: number;
  totalCount?: number;
  totalPage?: number;
  last?: boolean;
}
export interface GetCriticalLogFormContents {
  id?: number;
  progressStatusId?: number;
  invoiceNo?: string;
  billOfLandingNumber?: string;
  companyId?: number;
  companyName?: string;
  requesterMemberId?: number;
  requesterName?: string;
  approverMemberId?: number;
  approverName?: string;
  approverPositionName?: string;
  approverDepartmentName?: string;
  requestDate?: string;
  isEmergency?: boolean;
  statusBefore?: string;
  statusAfter?: string;
  createdAt?: string;
}
