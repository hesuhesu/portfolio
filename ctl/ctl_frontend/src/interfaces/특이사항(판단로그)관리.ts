/**
 * 판단로그 목록 조회 - 요청
 * GET /api/company/{companyId}/decision-logs
 */
export interface GetCompanyCompanyIdDecisionLogsApiForm {
  companyId: string | number | null;

  startDate?: string;
  endDate?: string;
  searchKeyword?: string;
  page?: string;
  size?: string;
  sortBy?: string;
  sortDirection?: string;
}

export const defaultGetCompanyCompanyIdDecisionLogsApiForm: GetCompanyCompanyIdDecisionLogsApiForm =
  {
    companyId: '',
    startDate: '',
    endDate: '',
    searchKeyword: '',
    page: '',
    size: '',
    sortBy: '',
    sortDirection: '',
  };

/**
 * 판단로그 목록 조회 - 응답
 * GET /api/company/{companyId}/decision-logs
 */
export interface GetCompanyCompanyIdDecisionLogsForm {
  contents?: GetCompanyCompanyIdDecisionLogsFormContents[];
  page?: number;
  size?: number;
  offset?: number;
  totalCount?: number;
  totalPage?: number;
  last?: boolean;
}

/**
 * 판단로그 수정 - 요청
 * PUT /api/company/{companyId}/decision-logs
 */
export interface PutCompanyCompanyIdDecisionLogsApiForm {
  companyId: string | number | null;

  id: string;
  logId: string;
  inv: string;
  author: string;
  content?: string;
}

export const defaultPutCompanyCompanyIdDecisionLogsApiForm: PutCompanyCompanyIdDecisionLogsApiForm =
  {
    companyId: '',
    id: '',
    logId: '',
    inv: '',
    author: '',
    content: '',
  };

/**
 * 판단로그 등록 - 요청
 * POST /api/company/{companyId}/decision-logs
 */
export interface PostCompanyCompanyIdDecisionLogsApiForm {
  companyId: string | number | null;

  logId: string;
  inv: string;
  author: string;
  content?: string;
}

export const defaultPostCompanyCompanyIdDecisionLogsApiForm: PostCompanyCompanyIdDecisionLogsApiForm =
  {
    companyId: '',
    logId: '',
    inv: '',
    author: '',
    content: '',
  };

/**
 * 판단로그 상세 조회 - 요청
 * GET /api/company/{companyId}/decision-logs/{id}
 */
export interface GetCompanyCompanyIdDecisionLogsIdApiForm {
  companyId: string | number | null;
  id: string | number | null;
}

export const defaultGetCompanyCompanyIdDecisionLogsIdApiForm: GetCompanyCompanyIdDecisionLogsIdApiForm =
  {
    companyId: '',
    id: '',
  };

/**
 * 판단로그 상세 조회 - 응답
 * GET /api/company/{companyId}/decision-logs/{id}
 */
export interface GetCompanyCompanyIdDecisionLogsIdForm {
  id?: number;
  logId?: string;
  inv?: string;
  content?: string;
  author?: string;
  createdAt?: string;
  updatedAt?: string;
  company?: GetCompanyCompanyIdDecisionLogsIdFormCompany;
  createdBy?: GetCompanyCompanyIdDecisionLogsIdFormCreatedBy;
  updatedBy?: GetCompanyCompanyIdDecisionLogsIdFormUpdatedBy;
}

/**
 * 판단로그 삭제 - 요청
 * DELETE /api/company/{companyId}/decision-logs/{id}
 */
export interface DeleteCompanyCompanyIdDecisionLogsIdApiForm {
  companyId: string | number | null;
  id: string | number | null;
}

export const defaultDeleteCompanyCompanyIdDecisionLogsIdApiForm: DeleteCompanyCompanyIdDecisionLogsIdApiForm =
  {
    companyId: '',
    id: '',
  };

export interface GetCompanyCompanyIdDecisionLogsFormContents {
  id?: number;
  logId?: string;
  inv?: string;
  content?: string;
  author?: string;
  createdAt?: string;
}

export interface PutCompanyCompanyIdDecisionLogsFormCompany {
  id?: number;
  name?: string;
  code?: string;
}

export interface PutCompanyCompanyIdDecisionLogsFormCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PutCompanyCompanyIdDecisionLogsFormUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PostCompanyCompanyIdDecisionLogsFormCompany {
  id?: number;
  name?: string;
  code?: string;
}

export interface PostCompanyCompanyIdDecisionLogsFormCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PostCompanyCompanyIdDecisionLogsFormUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface GetCompanyCompanyIdDecisionLogsIdFormCompany {
  id?: number;
  name?: string;
  code?: string;
}

export interface GetCompanyCompanyIdDecisionLogsIdFormCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface GetCompanyCompanyIdDecisionLogsIdFormUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}
