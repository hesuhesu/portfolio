/**
 * 템플릿 목록 조회 - 요청
 * GET /api/company/{companyId}/templates
 */
export interface GetCompanyCompanyIdTemplatesApiForm {
  companyId: string | number | null;

  page?: string;
  size?: string;
  sortBy?: string;
  sortDirection?: string;
}

export const defaultGetCompanyCompanyIdTemplatesApiForm: GetCompanyCompanyIdTemplatesApiForm =
  {
    companyId: '',
    page: '',
    size: '',
    sortBy: '',
    sortDirection: '',
  };

/**
 * 템플릿 목록 조회 - 응답
 * GET /api/company/{companyId}/templates
 */
export interface GetCompanyCompanyIdTemplatesForm {
  contents?: GetCompanyCompanyIdTemplatesFormContents[];
  page?: number;
  size?: number;
  offset?: number;
  totalCount?: number;
  totalPage?: number;
  last?: boolean;
}
export interface GetCompanyCompanyIdTemplatesFormContents {
  id?: number;
  name?: string;
  type?: string;
  ocrColumnCount?: number;
}

/**
 * 템플릿 기본정보 수정 - 요청
 * PUT /api/company/{companyId}/templates
 */
export interface PutCompanyCompanyIdTemplatesApiForm {
  companyId: string | number | null;

  id: string;
  name: string;
  type: string;
  description: string;
}

export const defaultPutCompanyCompanyIdTemplatesApiForm: PutCompanyCompanyIdTemplatesApiForm =
  {
    companyId: '',
    id: '',
    name: '',
    type: '',
    description: '',
  };

/**
 * 템플릿 기본정보 등록 - 요청
 * POST /api/company/{companyId}/templates
 */
export interface PostCompanyCompanyIdTemplatesApiForm {
  companyId: string | number | null;

  name: string;
  type: string;
  description: string;
}

export const defaultPostCompanyCompanyIdTemplatesApiForm: PostCompanyCompanyIdTemplatesApiForm =
  {
    companyId: '',
    name: '',
    type: '',
    description: '',
  };

/**
 * OCR 컬럼 단일 수정 - 요청
 * PUT /api/company/{companyId}/templates/ocr-columns
 */
export interface PutCompanyCompanyIdTemplatesOcrColumnsApiForm {
  companyId: string | number | null;

  id: string;
  name: string;
  columnName: string;
  type: string;
  notes?: string;
  order?: string;
}

export const defaultPutCompanyCompanyIdTemplatesOcrColumnsApiForm: PutCompanyCompanyIdTemplatesOcrColumnsApiForm =
  {
    companyId: '',
    id: '',
    name: '',
    columnName: '',
    type: '',
    notes: '',
    order: '',
  };

/**
 * OCR 컬럼 단일 추가 - 요청
 * POST /api/company/{companyId}/templates/ocr-columns
 */
export interface PostCompanyCompanyIdTemplatesOcrColumnsApiForm {
  companyId: string | number | null;

  templateId: string;
  name: string;
  columnName: string;
  type: string;
  notes?: string;
  order?: string;
}

export const defaultPostCompanyCompanyIdTemplatesOcrColumnsApiForm: PostCompanyCompanyIdTemplatesOcrColumnsApiForm =
  {
    companyId: '',
    templateId: '',
    name: '',
    columnName: '',
    type: '',
    notes: '',
    order: '',
  };

/**
 * OCR 컬럼 순서 변경 - 요청
 * PUT /api/company/{companyId}/templates/ocr-columns/reorder
 */
export interface PutCompanyCompanyIdTemplatesOcrColumnsReorderApiForm {
  companyId: string | number | null;

  templateId: string;
  ocrColumnIds: string[];
}

export const defaultPutCompanyCompanyIdTemplatesOcrColumnsReorderApiForm: PutCompanyCompanyIdTemplatesOcrColumnsReorderApiForm =
  {
    companyId: '',
    templateId: '',
    ocrColumnIds: [],
  };

/**
 * 문서유형별 템플릿 총 개수 조회 - 요청
 * GET /api/templates/type-counts
 */
export interface GetTemplatesTypeCountsApiForm {}

/**
 * 문서유형별 템플릿 총 개수 조회 - 응답
 * GET /api/templates/type-counts
 */
export interface GetTemplatesTypeCountsForm {
  blCount?: number;
  invCount?: number;
  plCount?: number;
}

/**
 * 문서유형별 OCR 컬럼명 목록 조회 - 요청
 * GET /api/templates/ocr-column-names/by-document-type
 */
export interface GetTemplatesOcrColumnNamesByDocumentTypeApiForm {
  type?: string;
}

export const defaultGetTemplatesOcrColumnNamesByDocumentTypeApiForm: GetTemplatesOcrColumnNamesByDocumentTypeApiForm =
  {
    type: '',
  };

/**
 * 문서유형별 OCR 컬럼명 목록 조회 - 응답
 * GET /api/templates/ocr-column-names/by-document-type
 */
export interface GetTemplatesOcrColumnNamesByDocumentTypeForm {
  type?: string;
  columnNames?: string[];
}

/**
 * 템플릿별 OCR 컬럼명 허용 목록 조회 - 요청
 * GET /api/company/{companyId}/templates/{templateId}/ocr-column-names
 */
export interface GetCompanyCompanyIdTemplatesTemplateIdOcrColumnNamesApiForm {
  companyId: string | number | null;
  templateId: string | number | null;
}

export const defaultGetCompanyCompanyIdTemplatesTemplateIdOcrColumnNamesApiForm: GetCompanyCompanyIdTemplatesTemplateIdOcrColumnNamesApiForm =
  {
    companyId: '',
    templateId: '',
  };

/**
 * 템플릿별 OCR 컬럼명 허용 목록 조회 - 응답
 * GET /api/company/{companyId}/templates/{templateId}/ocr-column-names
 */
export interface GetCompanyCompanyIdTemplatesTemplateIdOcrColumnNamesForm {}

/**
 * 템플릿 상세 조회 - 요청
 * GET /api/company/{companyId}/templates/{id}
 */
export interface GetCompanyCompanyIdTemplatesIdApiForm {
  companyId: string | number | null;
  id: string | number | null;
}

export const defaultGetCompanyCompanyIdTemplatesIdApiForm: GetCompanyCompanyIdTemplatesIdApiForm =
  {
    companyId: '',
    id: '',
  };

/**
 * 템플릿 상세 조회 - 응답
 * GET /api/company/{companyId}/templates/{id}
 */
export interface GetCompanyCompanyIdTemplatesIdForm {
  id?: number;
  name?: string;
  type?: string;
  description?: string;
  company?: GetCompanyCompanyIdTemplatesIdFormCompany;
  ocrColumnCount?: number;
  ocrColumns?: GetCompanyCompanyIdTemplatesIdFormOcrColumns[];
  createdAt?: string;
  updatedAt?: string;
  createdBy?: GetCompanyCompanyIdTemplatesIdFormCreatedBy;
  updatedBy?: GetCompanyCompanyIdTemplatesIdFormUpdatedBy;
}
export interface GetCompanyCompanyIdTemplatesIdFormCompany {
  id?: number;
  name?: string;
  code?: string;
}

export interface GetCompanyCompanyIdTemplatesIdFormOcrColumnsCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface GetCompanyCompanyIdTemplatesIdFormOcrColumnsUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface GetCompanyCompanyIdTemplatesIdFormOcrColumns {
  id?: number;
  name?: string;
  columnName?: string;
  type?: string;
  notes?: string;
  order?: number;
  createdAt?: string;
  updatedAt?: string;
  createdBy?: GetCompanyCompanyIdTemplatesIdFormOcrColumnsCreatedBy;
  updatedBy?: GetCompanyCompanyIdTemplatesIdFormOcrColumnsUpdatedBy;
}

export interface GetCompanyCompanyIdTemplatesIdFormCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface GetCompanyCompanyIdTemplatesIdFormUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

/**
 * 템플릿 삭제 - 요청
 * DELETE /api/company/{companyId}/templates/{id}
 */
export interface DeleteCompanyCompanyIdTemplatesIdApiForm {
  companyId: string | number | null;
  id: string | number | null;
}

export const defaultDeleteCompanyCompanyIdTemplatesIdApiForm: DeleteCompanyCompanyIdTemplatesIdApiForm =
  {
    companyId: '',
    id: '',
  };

/**
 * OCR 컬럼 단일 삭제 - 요청
 * DELETE /api/company/{companyId}/templates/ocr-columns/{ocrColumnId}
 */
export interface DeleteCompanyCompanyIdTemplatesOcrColumnsOcrColumnIdApiForm {
  companyId: string | number | null;
  ocrColumnId: string | number | null;
}

export const defaultDeleteCompanyCompanyIdTemplatesOcrColumnsOcrColumnIdApiForm: DeleteCompanyCompanyIdTemplatesOcrColumnsOcrColumnIdApiForm =
  {
    companyId: '',
    ocrColumnId: '',
  };

export interface PutCompanyCompanyIdTemplatesFormCompany {
  id?: number;
  name?: string;
  code?: string;
}

export interface PutCompanyCompanyIdTemplatesFormOcrColumnsCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PutCompanyCompanyIdTemplatesFormOcrColumnsUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PutCompanyCompanyIdTemplatesFormOcrColumns {
  id?: number;
  name?: string;
  columnName?: string;
  type?: string;
  notes?: string;
  order?: number;
  createdAt?: string;
  updatedAt?: string;
  createdBy?: PutCompanyCompanyIdTemplatesFormOcrColumnsCreatedBy;
  updatedBy?: PutCompanyCompanyIdTemplatesFormOcrColumnsUpdatedBy;
}

export interface PutCompanyCompanyIdTemplatesFormCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PutCompanyCompanyIdTemplatesFormUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PostCompanyCompanyIdTemplatesFormCompany {
  id?: number;
  name?: string;
  code?: string;
}

export interface PostCompanyCompanyIdTemplatesFormCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PostCompanyCompanyIdTemplatesFormUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PutCompanyCompanyIdTemplatesOcrColumnsFormCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PutCompanyCompanyIdTemplatesOcrColumnsFormUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PostCompanyCompanyIdTemplatesOcrColumnsFormCreatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}

export interface PostCompanyCompanyIdTemplatesOcrColumnsFormUpdatedBy {
  id?: number;
  loginId?: string;
  name?: string;
}
