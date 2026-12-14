import dayjs from 'dayjs';

/**
 * 파트마스터 목록 조회 - 요청
 * GET /api/company/{companyId}/part-masters
 */
export interface GetCompanyCompanyIdPartMastersApiForm {
  companyId: string | number | null;

  status?: string;
  searchKeyword?: string;
  page?: string;
  size?: string;
  sortBy?: string;
  sortDirection?: string;
}

export const defaultGetCompanyCompanyIdPartMastersApiForm: GetCompanyCompanyIdPartMastersApiForm =
  {
    companyId: '',
    status: '',
    searchKeyword: '',
    page: '',
    size: '',
    sortBy: '',
    sortDirection: '',
  };

/**
 * 파트마스터 목록 조회 - 응답
 * GET /api/company/{companyId}/part-masters
 */
export interface GetCompanyCompanyIdPartMastersForm {
  contents?: GetCompanyCompanyIdPartMastersFormContents[];
  page?: number;
  size?: number;
  offset?: number;
  totalCount?: number;
  totalPage?: number;
  last?: boolean;
}
export interface GetCompanyCompanyIdPartMastersFormContents {
  id?: number;
  materialNumber?: string;
  materialName?: string;
  hs?: string;
  notes?: string;
  updatedAt?: string;
  status?: string;
}

/**
 * 파트마스터 수정 - 요청
 * PUT /api/company/{companyId}/part-masters
 */
export interface PutCompanyCompanyIdPartMastersApiForm {
  companyId: string | number | null;

  id: string;
  materialNumber: string;
  materialName: string;
  hs: string;
  status: string;
  notes?: string;
}

export const defaultPutCompanyCompanyIdPartMastersApiForm: PutCompanyCompanyIdPartMastersApiForm =
  {
    companyId: '',
    id: '',
    materialNumber: '',
    materialName: '',
    hs: '',
    status: '',
    notes: '',
  };

/**
 * 파트마스터 등록 - 요청
 * POST /api/company/{companyId}/part-masters
 */
export interface PostCompanyCompanyIdPartMastersApiForm {
  companyId: string | number | null;

  materialNumber: string;
  materialName: string;
  hs: string;
  status: string;
  notes?: string;
}

export const defaultPostCompanyCompanyIdPartMastersApiForm: PostCompanyCompanyIdPartMastersApiForm =
  {
    companyId: '',
    materialNumber: '',
    materialName: '',
    hs: '',
    status: '',
    notes: '',
  };

/**
 * 파트마스터 엑셀 일괄 업로드 - 요청
 * POST /api/company/{companyId}/part-masters/upload
 */
export interface PostCompanyCompanyIdPartMastersUploadApiForm {
  companyId: string | number | null;

  file: File | null;
}

export const defaultPostCompanyCompanyIdPartMastersUploadApiForm: PostCompanyCompanyIdPartMastersUploadApiForm =
  {
    companyId: '',
    file: null,
  };

/**
 * 파트마스터 상세 조회 - 요청
 * GET /api/company/{companyId}/part-masters/{id}
 */
export interface GetCompanyCompanyIdPartMastersIdApiForm {
  companyId: string | number | null;
  id: string | number | null;
}

export const defaultGetCompanyCompanyIdPartMastersIdApiForm: GetCompanyCompanyIdPartMastersIdApiForm =
  {
    companyId: '',
    id: '',
  };

/**
 * 파트마스터 상세 조회 - 응답
 * GET /api/company/{companyId}/part-masters/{id}
 */
export interface GetCompanyCompanyIdPartMastersIdForm {
  id?: number;
  materialNumber?: string;
  materialName?: string;
  hs?: string;
  notes?: string;
  company?: GetCompanyCompanyIdPartMastersIdFormCompany;
  createdAt?: string;
  updatedAt?: string;
  createdBy?: GetCompanyCompanyIdPartMastersIdFormCreatedBy;
  updatedBy?: GetCompanyCompanyIdPartMastersIdFormUpdatedBy;
  status?: string;
}
export interface GetCompanyCompanyIdPartMastersIdFormCompany {
  id?: number;
  name?: string;
  code?: string;
}

export interface GetCompanyCompanyIdPartMastersIdFormCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface GetCompanyCompanyIdPartMastersIdFormUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

/**
 * 파트마스터 삭제 - 요청
 * DELETE /api/company/{companyId}/part-masters/{id}
 */
export interface DeleteCompanyCompanyIdPartMastersIdApiForm {
  companyId: string | number | null;
  id: string | number | null;
}

export const defaultDeleteCompanyCompanyIdPartMastersIdApiForm: DeleteCompanyCompanyIdPartMastersIdApiForm =
  {
    companyId: '',
    id: '',
  };

/**
 * 파트마스터 목록 엑셀 추출 - 요청
 * GET /api/company/{companyId}/part-masters/export
 */
export interface GetCompanyCompanyIdPartMastersExportApiForm {
  companyId: string | number | null;

  status?: string;
  searchKeyword?: string;
  sortBy?: string;
  sortDirection?: string;
}

export const defaultGetCompanyCompanyIdPartMastersExportApiForm: GetCompanyCompanyIdPartMastersExportApiForm =
  {
    companyId: '',
    status: '',
    searchKeyword: '',
    sortBy: '',
    sortDirection: '',
  };

/**
 * 파트마스터 목록 엑셀 추출 - 응답
 * GET /api/company/{companyId}/part-masters/export
 */
export interface GetCompanyCompanyIdPartMastersExportForm {}

/**
 * 파트마스터 엑셀 업로드 양식 다운로드 - 요청
 * GET /api/company/part-masters/upload/template
 */
export interface GetCompanyPartMastersUploadTemplateApiForm {}

/**
 * 파트마스터 엑셀 업로드 양식 다운로드 - 응답
 * GET /api/company/part-masters/upload/template
 */
export interface GetCompanyPartMastersUploadTemplateForm {}

export interface PutCompanyCompanyIdPartMastersFormCompany {
  id?: number;
  name?: string;
  code?: string;
}

export interface PutCompanyCompanyIdPartMastersFormCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PutCompanyCompanyIdPartMastersFormUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PostCompanyCompanyIdPartMastersFormCompany {
  id?: number;
  name?: string;
  code?: string;
}

export interface PostCompanyCompanyIdPartMastersFormCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PostCompanyCompanyIdPartMastersFormUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}
