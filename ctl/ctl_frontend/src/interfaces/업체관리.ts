/**
 * 업체 목록 조회 - 요청
 * GET /api/company
 */
export interface GetCompanyApiForm {
  page?: string;
  size?: string;
  searchKeyword?: string;
}

export const defaultGetCompanyApiForm: GetCompanyApiForm = {
  page: '',
  size: '',
  searchKeyword: '',
};

/**
 * 업체 목록 조회 - 응답
 * GET /api/company
 */
export interface GetCompanyForm {
  contents?: GetCompanyFormContents[];
  page?: number;
  size?: number;
  offset?: number;
  totalCount?: number;
  totalPage?: number;
  last?: boolean;
}

/**
 * 업체 수정 - 요청
 * PUT /api/company
 */
export interface PutCompanyApiForm {
  id: string;
  name: string;
  code: string;
  businessNumber: string;
  manager: string;
  phone: string;
  email: string;
}

export const defaultPutCompanyApiForm: PutCompanyApiForm = {
  id: '',
  name: '',
  code: '',
  businessNumber: '',
  manager: '',
  phone: '',
  email: '',
};

/**
 * 업체 등록 - 요청
 * POST /api/company
 */
export interface PostCompanyApiForm {
  name: string;
  code: string;
  businessNumber: string;
  manager: string;
  phone: string;
  email: string;
}

export const defaultPostCompanyApiForm: PostCompanyApiForm = {
  name: '',
  code: '',
  businessNumber: '',
  manager: '',
  phone: '',
  email: '',
};

/**
 * 업체 상세 조회 - 요청
 * GET /api/company/{id}
 */
export interface GetCompanyIdApiForm {
  id: string | number | null;
}

export const defaultGetCompanyIdApiForm: GetCompanyIdApiForm = {
  id: '',
};

/**
 * 업체 상세 조회 - 응답
 * GET /api/company/{id}
 */
export interface GetCompanyIdForm {
  id?: number;
  name?: string;
  code?: string;
  businessNumber?: string;
  manager?: string;
  phone?: string;
  email?: string;
  createdAt?: string;
  updatedAt?: string;
  createdBy?: GetCompanyIdFormCreatedBy;
  updatedBy?: GetCompanyIdFormUpdatedBy;
}

/**
 * 업체 삭제 - 요청
 * DELETE /api/company/{id}
 */
export interface DeleteCompanyIdApiForm {
  id: string | number | null;
}

export const defaultDeleteCompanyIdApiForm: DeleteCompanyIdApiForm = {
  id: '',
};

export interface GetCompanyFormContentsCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface GetCompanyFormContentsUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface GetCompanyFormContents {
  id?: number;
  name?: string;
  code?: string;
  businessNumber?: string;
  manager?: string;
  phone?: string;
  email?: string;
  createdAt?: string;
  updatedAt?: string;
  createdBy?: GetCompanyFormContentsCreatedBy;
  updatedBy?: GetCompanyFormContentsUpdatedBy;
}

export interface PutCompanyFormCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PutCompanyFormUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PostCompanyFormCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PostCompanyFormUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface GetCompanyIdFormCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface GetCompanyIdFormUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}
