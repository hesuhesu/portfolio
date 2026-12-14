import type { SearchFieldItem } from '../common/utils/searchField';

/**
 * 룰 목록 조회 - 요청
 * GET /api/company/{companyId}/rules
 */
export interface GetCompanyCompanyIdRulesApiForm {
  companyId: string | number | null;

  startDate?: string;
  endDate?: string;
  searchKeyword?: string;
  /** 컬럼별 다중 필터 [{key,value}] — API 전송 시 JSON 문자열 */
  searchField?: SearchFieldItem[];
  page?: string;
  size?: string;
  sortBy?: string;
  sortDirection?: string;
}

export const defaultGetCompanyCompanyIdRulesApiForm: GetCompanyCompanyIdRulesApiForm =
  {
    companyId: '',
    startDate: '',
    endDate: '',
    searchKeyword: '',
    searchField: [],
    page: '',
    size: '',
    sortBy: '',
    sortDirection: '',
  };

/**
 * 룰 목록 조회 - 응답
 * GET /api/company/{companyId}/rules
 */
export interface GetCompanyCompanyIdRulesForm {
  contents?: GetCompanyCompanyIdRulesFormContents[];
  page?: number;
  size?: number;
  offset?: number;
  totalCount?: number;
  totalPage?: number;
  last?: boolean;
}

/**
 * 룰 단일 수정 - 요청
 * PUT /api/company/{companyId}/rules
 */
export interface PutCompanyCompanyIdRulesApiForm {
  companyId: string | number | null;

  id: string;
  ruleId: string;
  condition: string;
  riskScore: string;
  weight: string;
  detail?: string;
  purpose?: string;
}

export const defaultPutCompanyCompanyIdRulesApiForm: PutCompanyCompanyIdRulesApiForm =
  {
    companyId: '',
    id: '',
    ruleId: '',
    condition: '',
    riskScore: '',
    weight: '',
    detail: '',
    purpose: '',
  };

/**
 * 룰 단일 등록 - 요청
 * POST /api/company/{companyId}/rules
 */
export interface PostCompanyCompanyIdRulesApiForm {
  companyId: string | number | null;

  ruleId: string;
  condition: string;
  riskScore: string;
  weight: string;
  detail?: string;
  purpose?: string;
}

export const defaultPostCompanyCompanyIdRulesApiForm: PostCompanyCompanyIdRulesApiForm =
  {
    companyId: '',
    ruleId: '',
    condition: '',
    riskScore: '',
    weight: '',
    detail: '',
    purpose: '',
  };

/**
 * 업체 위험도 등급 조회 - 요청
 * GET /api/company/{companyId}/rules/danger-degrees
 */
export interface GetCompanyCompanyIdRulesDangerDegreesApiForm {
  companyId: string | number | null;
}

export const defaultGetCompanyCompanyIdRulesDangerDegreesApiForm: GetCompanyCompanyIdRulesDangerDegreesApiForm =
  {
    companyId: '',
  };

/**
 * 업체 위험도 등급 조회 - 응답
 * GET /api/company/{companyId}/rules/danger-degrees
 */
export interface GetCompanyCompanyIdRulesDangerDegreesForm {
  id?: number;
  degree?: string;
  scoreBoundary?: number;
  weightBoundary?: number;
}

/**
 * 업체 위험도 등급 저장 - 요청
 * PUT /api/company/{companyId}/rules/danger-degrees
 */
export interface PutCompanyCompanyIdRulesDangerDegreesApiForm {
  companyId: string | number | null;

  items: PutCompanyCompanyIdRulesDangerDegreesApiFormItems[];
}

export const defaultPutCompanyCompanyIdRulesDangerDegreesApiForm: PutCompanyCompanyIdRulesDangerDegreesApiForm =
  {
    companyId: '',
    items: [],
  };

/**
 * 룰 단일 상세 조회 - 요청
 * GET /api/company/{companyId}/rules/{id}
 */
export interface GetCompanyCompanyIdRulesIdApiForm {
  companyId: string | number | null;
  id: string | number | null;
}

export const defaultGetCompanyCompanyIdRulesIdApiForm: GetCompanyCompanyIdRulesIdApiForm =
  {
    companyId: '',
    id: '',
  };

/**
 * 룰 단일 상세 조회 - 응답
 * GET /api/company/{companyId}/rules/{id}
 */
export interface GetCompanyCompanyIdRulesIdForm {
  id?: number;
  ruleId?: string;
  condition?: string;
  riskScore?: number;
  weight?: number;
  detail?: string;
  purpose?: string;
  commonRule?: boolean;
  company?: GetCompanyCompanyIdRulesIdFormCompany;
  createdAt?: string;
  updatedAt?: string;
  createdBy?: GetCompanyCompanyIdRulesIdFormCreatedBy;
  updatedBy?: GetCompanyCompanyIdRulesIdFormUpdatedBy;
}

/**
 * 룰 단일 삭제 - 요청
 * DELETE /api/company/{companyId}/rules/{id}
 */
export interface DeleteCompanyCompanyIdRulesIdApiForm {
  companyId: string | number | null;
  id: string | number | null;
}

export const defaultDeleteCompanyCompanyIdRulesIdApiForm: DeleteCompanyCompanyIdRulesIdApiForm =
  {
    companyId: '',
    id: '',
  };

export interface GetCompanyCompanyIdRulesFormContents {
  id?: number;
  ruleId?: string;
  condition?: string;
  riskScore?: number;
  weight?: number;
  detail?: string;
  purpose?: string;
  commonRule?: boolean;
  createdAt?: string;
}

export interface PutCompanyCompanyIdRulesFormCompany {
  id?: number;
  name?: string;
  code?: string;
}

export interface PutCompanyCompanyIdRulesFormCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PutCompanyCompanyIdRulesFormUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PostCompanyCompanyIdRulesFormCompany {
  id?: number;
  name?: string;
  code?: string;
}

export interface PostCompanyCompanyIdRulesFormCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PostCompanyCompanyIdRulesFormUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PutCompanyCompanyIdRulesDangerDegreesApiFormItems {
  degree: string;
  scoreBoundary: string;
  weightBoundary: string;
}

export interface GetCompanyCompanyIdRulesIdFormCompany {
  id?: number;
  name?: string;
  code?: string;
}

export interface GetCompanyCompanyIdRulesIdFormCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface GetCompanyCompanyIdRulesIdFormUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}
