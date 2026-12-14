import type { SearchFieldItem } from '../common/utils/searchField';

/**
 * 공통룰 목록 조회 - 요청
 * GET /api/rules
 */
export interface GetRulesApiForm {
  searchKeyword?: string;
  page?: string;
  size?: string;
  sortBy?: string;
  sortDirection?: string;
  /** 컬럼별 다중 필터 (AND). API 전송 시 JSON 문자열로 직렬화 */
  searchField?: SearchFieldItem[];
}

export const defaultGetRulesApiForm: GetRulesApiForm = {
  searchKeyword: '',
  page: '1',
  size: '10',
  sortBy: '',
  sortDirection: '',
  searchField: [],
};

/**
 * 공통룰 목록 조회 - 응답
 * GET /api/rules
 */
export interface GetRulesForm {
  contents?: GetRulesFormContents[];
  page?: number;
  size?: number;
  offset?: number;
  totalCount?: number;
  totalPage?: number;
  last?: boolean;
}

/**
 * 공통룰 단일 수정 - 요청
 * PUT /api/rules
 */
export interface PutRulesApiForm {
  id: string;
  ruleId: string;
  condition: string;
  riskScore: string;
  weight: string;
  detail?: string;
  purpose?: string;
}

export const defaultPutRulesApiForm: PutRulesApiForm = {
  id: '',
  ruleId: '',
  condition: '',
  riskScore: '',
  weight: '',
  detail: '',
  purpose: '',
};

/**
 * 공통룰 단일 등록 - 요청
 * POST /api/rules
 */
export interface PostRulesApiForm {
  ruleId: string;
  condition: string;
  riskScore: string;
  weight: string;
  detail?: string;
  purpose?: string;
}

export const defaultPostRulesApiForm: PostRulesApiForm = {
  ruleId: '',
  condition: '',
  riskScore: '',
  weight: '',
  detail: '',
  purpose: '',
};

/**
 * 공통룰 Risk Score·가중치 일괄 수정 - 요청
 * PUT /api/rules/risk-weights
 */
export interface PutRulesRiskWeightsApiForm {
  items: PutRulesRiskWeightsApiFormItems[];
}

export const defaultPutRulesRiskWeightsApiForm: PutRulesRiskWeightsApiForm = {
  items: [],
};

/**
 * 공통 위험도 등급 조회 - 요청
 * GET /api/rules/danger-degrees
 */
export interface GetRulesDangerDegreesApiForm {}

/**
 * 공통 위험도 등급 조회 - 응답
 * GET /api/rules/danger-degrees
 */
export interface GetRulesDangerDegreesForm {
  id?: number;
  degree?: string;
  scoreBoundary?: number;
  weightBoundary?: number;
}

/**
 * 공통 위험도 등급 저장 - 요청
 * PUT /api/rules/danger-degrees
 */
export interface PutRulesDangerDegreesApiForm {
  items: PutRulesDangerDegreesApiFormItems[];
}

export const defaultPutRulesDangerDegreesApiForm: PutRulesDangerDegreesApiForm =
  {
    items: [],
  };

/**
 * 공통룰 단일 삭제 - 요청
 * DELETE /api/rules/{id}
 */
export interface DeleteRulesIdApiForm {
  id: string | number | null;
}

export const defaultDeleteRulesIdApiForm: DeleteRulesIdApiForm = {
  id: '',
};

export interface GetRulesFormContents {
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

export interface PutRulesFormCompany {
  id?: number;
  name?: string;
  code?: string;
}

export interface PutRulesFormCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PutRulesFormUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PostRulesFormCompany {
  id?: number;
  name?: string;
  code?: string;
}

export interface PostRulesFormCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PostRulesFormUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PutRulesRiskWeightsApiFormItems {
  id: string;
  riskScore: string;
  weight: string;
}

export interface PutRulesDangerDegreesApiFormItems {
  degree: string;
  scoreBoundary: string;
  weightBoundary: string;
}
