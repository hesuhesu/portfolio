import dayjs from 'dayjs';
import type { SearchFieldItem } from '../common/utils/searchField';

/** 기간 기본값 — 오늘부터 과거 2년 */
const buildDefaultDateRange = () => ({
  startDate: dayjs().subtract(2, 'year').format('YYYY-MM-DD'),
  endDate: dayjs().format('YYYY-MM-DD'),
});

/**
 * 승인 요청 - 요청
 * POST /api/approval/documents/{id}/request
 */
export interface PostApprovalDocumentsIdRequestApiForm {
  id: string | number | null;

  approverMemberId: string;
  isEmergency?: boolean | string;
  outOfRangeRuleReasons?: PostApprovalDocumentsIdRequestApiFormOutOfRangeRuleReasons[];
}
export interface PostApprovalDocumentsIdRequestApiFormOutOfRangeRuleReasons {
  ruleId: string;
  reason: string;
}

export const defaultPostApprovalDocumentsIdRequestApiForm: PostApprovalDocumentsIdRequestApiForm =
  {
    id: '',
    approverMemberId: '',
    isEmergency: false,
    outOfRangeRuleReasons: [],
  };

/**
 * 승인 처리 - 요청
 * POST /api/approval/documents/{id}/approve
 */
export interface PostApprovalDocumentsIdApproveApiForm {
  id: string | number | null;
}

export const defaultPostApprovalDocumentsIdApproveApiForm: PostApprovalDocumentsIdApproveApiForm =
  {
    id: '',
  };

/**
 * 긴급건 요청 - 요청
 * POST /api/approval/documents/{id}/emergency
 */
export interface PostApprovalDocumentsIdEmergencyApiForm {
  id: string | number | null;
}

export const defaultPostApprovalDocumentsIdEmergencyApiForm: PostApprovalDocumentsIdEmergencyApiForm =
  {
    id: '',
  };

/**
 * 승인 문서 목록 조회 - 요청
 * GET /api/approval/documents
 */
export interface GetApprovalDocumentsApiForm {
  size?: string;
  startDate?: string;
  endDate?: string;
  degree?: string;
  status?: string;
  searchKeyword?: string;
  page?: string;
  sortBy?: string;
  sortDirection?: string;
  /** 컬럼별 다중 필터 (AND). API 전송 시 JSON 문자열로 직렬화 */
  searchField?: SearchFieldItem[];
}

export const defaultGetApprovalDocumentsApiForm: GetApprovalDocumentsApiForm = {
  page: '1',
  size: '10',
  // useDynamicSearchParams가 defaultValues 키만 URL↔state 동기화 — 빈 값이면 API 미전송·백엔드 id DESC
  sortBy: '',
  sortDirection: '',
  searchKeyword: '',
  degree: '',
  status: '',
  searchField: [],
  ...buildDefaultDateRange(),
};

/**
 * 승인 문서 목록 조회 - 응답
 * GET /api/approval/documents
 */
export interface GetApprovalDocumentsForm {
  contents?: GetApprovalDocumentsFormContents[];
  page?: number;
  size?: number;
  offset?: number;
  totalCount?: number;
  totalPage?: number;
  last?: boolean;
}
export interface GetApprovalDocumentsFormContents {
  id?: number;
  isEmergency?: boolean;
  invoiceNo?: string;
  billOfLandingNumber?: string;
  degree?: string;
  totalRuleCount?: number;
  outOfRangeRuleCount?: number;
  requestDate?: string;
  status?: string;
}

/**
 * 승인 문서 상세 조회 - 요청
 * GET /api/approval/documents/{id}
 */
export interface GetApprovalDocumentsIdApiForm {
  id: string | number | null;
}

export const defaultGetApprovalDocumentsIdApiForm: GetApprovalDocumentsIdApiForm =
  {
    id: '',
  };

/**
 * 승인 문서 상세 조회 - 응답
 * GET /api/approval/documents/{id}
 */
export interface GetApprovalDocumentsIdForm {
  id?: number;
  degree?: string;
  billOfLandingNumber?: string;
  invoiceNo?: string;
  isEmergency?: boolean;
  requestDate?: string;
  status?: string;
  uploaderName?: string;
  approver?: GetApprovalDocumentsIdFormApprover;
  totalRuleCount?: number;
  outOfRangeRuleCount?: number;
  outOfRangeRules?: GetApprovalDocumentsIdFormOutOfRangeRules[];
  viewerType?: string;
}
export interface GetApprovalDocumentsIdFormApprover {
  id?: number;
  name?: string;
  position?: string;
}

export interface GetApprovalDocumentsIdFormOutOfRangeRulesRule {
  id?: number;
  ruleId?: string;
  condition?: string;
  riskScore?: number;
  weight?: number;
  detail?: string;
  purpose?: string;
}

export interface GetApprovalDocumentsIdFormOutOfRangeRules {
  reason?: string;
  rule?: GetApprovalDocumentsIdFormOutOfRangeRulesRule;
}

/**
 * 결재 대상자 목록 조회 - 요청
 * GET /api/approval/documents/{id}/members
 */
export interface GetApprovalDocumentsIdMembersApiForm {
  id: string | number | null;
}

export const defaultGetApprovalDocumentsIdMembersApiForm: GetApprovalDocumentsIdMembersApiForm =
  {
    id: '',
  };

/**
 * 결재 대상자 목록 조회 - 응답
 * GET /api/approval/documents/{id}/members
 */
export interface GetApprovalDocumentsIdMembersForm {
  id?: number;
  name?: string;
  department?: string;
  position?: string;
}
