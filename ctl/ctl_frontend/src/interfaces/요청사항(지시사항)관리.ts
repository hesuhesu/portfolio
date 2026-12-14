import type { SearchFieldItem } from '../common/utils/searchField';

/**
 * 지시사항 목록 조회 - 요청
 * GET /api/company/{companyId}/instructions
 */
export interface GetCompanyCompanyIdInstructionsApiForm {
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

export const defaultGetCompanyCompanyIdInstructionsApiForm: GetCompanyCompanyIdInstructionsApiForm =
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
 * 지시사항 목록 조회 - 응답
 * GET /api/company/{companyId}/instructions
 */
export interface GetCompanyCompanyIdInstructionsForm {
  contents?: GetCompanyCompanyIdInstructionsFormContents[];
  page?: number;
  size?: number;
  offset?: number;
  totalCount?: number;
  totalPage?: number;
  last?: boolean;
}

/**
 * 지시사항 수정 - 요청
 * PUT /api/company/{companyId}/instructions
 */
export interface PutCompanyCompanyIdInstructionsApiForm {
  companyId: string | number | null;

  id: string;
  instructionId: string;
  title: string;
  author: string;
  content: string;
}

export const defaultPutCompanyCompanyIdInstructionsApiForm: PutCompanyCompanyIdInstructionsApiForm =
  {
    companyId: '',
    id: '',
    instructionId: '',
    title: '',
    author: '',
    content: '',
  };

/**
 * 지시사항 등록 - 요청
 * POST /api/company/{companyId}/instructions
 */
export interface PostCompanyCompanyIdInstructionsApiForm {
  companyId: string | number | null;

  instructionId: string;
  title: string;
  author: string;
  content: string;
}

export const defaultPostCompanyCompanyIdInstructionsApiForm: PostCompanyCompanyIdInstructionsApiForm =
  {
    companyId: '',
    instructionId: '',
    title: '',
    author: '',
    content: '',
  };

/**
 * 지시사항 상세 조회 - 요청
 * GET /api/company/{companyId}/instructions/{id}
 */
export interface GetCompanyCompanyIdInstructionsIdApiForm {
  companyId: string | number | null;
  id: string | number | null;
}

export const defaultGetCompanyCompanyIdInstructionsIdApiForm: GetCompanyCompanyIdInstructionsIdApiForm =
  {
    companyId: '',
    id: '',
  };

/**
 * 지시사항 상세 조회 - 응답
 * GET /api/company/{companyId}/instructions/{id}
 */
export interface GetCompanyCompanyIdInstructionsIdForm {
  id?: number;
  instructionId?: string;
  title?: string;
  content?: string;
  author?: string;
  createdAt?: string;
  updatedAt?: string;
  company?: GetCompanyCompanyIdInstructionsIdFormCompany;
  createdBy?: GetCompanyCompanyIdInstructionsIdFormCreatedBy;
  updatedBy?: GetCompanyCompanyIdInstructionsIdFormUpdatedBy;
}

/**
 * 지시사항 삭제 - 요청
 * DELETE /api/company/{companyId}/instructions/{id}
 */
export interface DeleteCompanyCompanyIdInstructionsIdApiForm {
  companyId: string | number | null;
  id: string | number | null;
}

export const defaultDeleteCompanyCompanyIdInstructionsIdApiForm: DeleteCompanyCompanyIdInstructionsIdApiForm =
  {
    companyId: '',
    id: '',
  };

export interface GetCompanyCompanyIdInstructionsFormContents {
  id?: number;
  instructionId?: string;
  title?: string;
  content?: string;
  author?: string;
  createdAt?: string;
}

export interface PutCompanyCompanyIdInstructionsFormCompany {
  id?: number;
  name?: string;
  code?: string;
}

export interface PutCompanyCompanyIdInstructionsFormCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PutCompanyCompanyIdInstructionsFormUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PostCompanyCompanyIdInstructionsFormCompany {
  id?: number;
  name?: string;
  code?: string;
}

export interface PostCompanyCompanyIdInstructionsFormCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PostCompanyCompanyIdInstructionsFormUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface GetCompanyCompanyIdInstructionsIdFormCompany {
  id?: number;
  name?: string;
  code?: string;
}

export interface GetCompanyCompanyIdInstructionsIdFormCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface GetCompanyCompanyIdInstructionsIdFormUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}
