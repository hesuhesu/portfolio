import dayjs from 'dayjs';
import type { SearchFieldItem } from '../common/utils/searchField';

/**
 * 진행중인 업무 목록 조회 - 요청
 * GET /api/dashboard/works
 */
export interface GetDashboardWorksApiForm {
  page?: string;
  size?: string;
  sortBy?: string;
  sortDirection?: string;
  degree?: string;
  status?: string;
  isEmergency?: boolean | string;
  startDate?: string;
  endDate?: string;
  billOfLandingNumber?: string;
  /** 컬럼별 다중 필터 (AND). API 전송 시 JSON 문자열로 직렬화 */
  searchField?: SearchFieldItem[];
}

export const defaultGetDashboardWorksApiForm: GetDashboardWorksApiForm = {
  page: '',
  size: '',
  sortBy: '',
  sortDirection: '',
  degree: '',
  status: '',
  isEmergency: false,
  startDate: '',
  endDate: '',
  billOfLandingNumber: '',
  searchField: [],
};

/**
 * 진행중인 업무 목록 조회 - 응답
 * GET /api/dashboard/works
 */
export interface GetDashboardWorksForm {
  contents?: GetDashboardWorksFormContents[];
  page?: number;
  size?: number;
  offset?: number;
  totalCount?: number;
  totalPage?: number;
  last?: boolean;
}
export interface GetDashboardWorksFormContents {
  id?: number;
  degree?: string;
  status?: string;
  billOfLandingNumber?: string;
  reviewNeededCount?: number;
  isEmergency?: boolean;
  uploaderName?: string;
  riskScore?: number;
  validationDatetime?: string;
}

/**
 * 대시보드 요약 통계 조회 - 요청
 * GET /api/dashboard/summary
 */
export interface GetDashboardSummaryApiForm {}

/**
 * 대시보드 요약 통계 조회 - 응답
 * GET /api/dashboard/summary
 */
export interface GetDashboardSummaryForm {
  todayUploadCount?: number;
  reviewNeededCount?: number;
  approvalPendingCount?: number;
  approvalCompleteCount?: number;
}
