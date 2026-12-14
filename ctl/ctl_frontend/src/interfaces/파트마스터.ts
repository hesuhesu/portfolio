import dayjs from 'dayjs';

/**
 * 파트마스터 단일 행 수정 - 요청
 * PUT /api/company/{companyId}/part-master/rows/{rowId}
 */
export interface PutCompanyCompanyIdPartMasterRowsRowIdApiForm {
  companyId: string | number | null;
  rowId: string | number | null;

  values: PutCompanyCompanyIdPartMasterRowsRowIdApiFormValues[];
}
export interface PutCompanyCompanyIdPartMasterRowsRowIdApiFormValues {
  columnDefId: string;
  value?: string;
}

export const defaultPutCompanyCompanyIdPartMasterRowsRowIdApiForm: PutCompanyCompanyIdPartMasterRowsRowIdApiForm =
  {
    companyId: '',
    rowId: '',
    values: [],
  };

/**
 * 파트마스터 단일 행 삭제 - 요청
 * DELETE /api/company/{companyId}/part-master/rows/{rowId}
 */
export interface DeleteCompanyCompanyIdPartMasterRowsRowIdApiForm {
  companyId: string | number | null;
  rowId: string | number | null;
}

export const defaultDeleteCompanyCompanyIdPartMasterRowsRowIdApiForm: DeleteCompanyCompanyIdPartMasterRowsRowIdApiForm =
  {
    companyId: '',
    rowId: '',
  };

/**
 * 파트마스터 컬럼 정의 라벨 수정 - 요청
 * PUT /api/company/{companyId}/part-master/columns/{columnDefId}
 */
export interface PutCompanyCompanyIdPartMasterColumnsColumnDefIdApiForm {
  companyId: string | number | null;
  columnDefId: string | number | null;

  label: string;
}

export const defaultPutCompanyCompanyIdPartMasterColumnsColumnDefIdApiForm: PutCompanyCompanyIdPartMasterColumnsColumnDefIdApiForm =
  {
    companyId: '',
    columnDefId: '',
    label: '',
  };

/**
 * 파트마스터 컬럼 정의 삭제 - 요청
 * DELETE /api/company/{companyId}/part-master/columns/{columnDefId}
 */
export interface DeleteCompanyCompanyIdPartMasterColumnsColumnDefIdApiForm {
  companyId: string | number | null;
  columnDefId: string | number | null;
}

export const defaultDeleteCompanyCompanyIdPartMasterColumnsColumnDefIdApiForm: DeleteCompanyCompanyIdPartMasterColumnsColumnDefIdApiForm =
  {
    companyId: '',
    columnDefId: '',
  };

/**
 * 파트마스터 엑셀 업로드 - 요청
 * POST /api/company/{companyId}/part-master/upload
 */
export interface PostCompanyCompanyIdPartMasterUploadApiForm {
  companyId: string | number | null;

  file: File | null;
}

export const defaultPostCompanyCompanyIdPartMasterUploadApiForm: PostCompanyCompanyIdPartMasterUploadApiForm =
  {
    companyId: '',
    file: null,
  };

import type { SearchFieldItem } from '../common/utils/searchField';

/**
 * 파트마스터 데이터 목록 조회 - 요청
 * GET /api/company/{companyId}/part-master/rows
 */
export interface GetCompanyCompanyIdPartMasterRowsApiForm {
  companyId: string | number | null;

  page?: string;
  size?: string;
  searchKeyword?: string;
  /** 컬럼별 다중 필터 [{key,value}] — updatedAt | column-{id} */
  searchField?: SearchFieldItem[];
}

export const defaultGetCompanyCompanyIdPartMasterRowsApiForm: GetCompanyCompanyIdPartMasterRowsApiForm =
  {
    companyId: '',
    page: '',
    size: '',
    searchKeyword: '',
    searchField: [],
  };

/**
 * 파트마스터 데이터 목록 조회 - 응답
 * GET /api/company/{companyId}/part-master/rows
 */
export interface GetCompanyCompanyIdPartMasterRowsForm {
  contents?: GetCompanyCompanyIdPartMasterRowsFormContents[];
  page?: number;
  size?: number;
  offset?: number;
  totalCount?: number;
  totalPage?: number;
  last?: boolean;
}
export interface GetCompanyCompanyIdPartMasterRowsFormContentsValues {
  partMasterRowId?: number;
  columnDefId?: number;
  label?: string;
  dataType?: string;
  value?: string;
}

export interface GetCompanyCompanyIdPartMasterRowsFormContents {
  id?: number;
  partMasterId?: number;
  createdAt?: string;
  updatedAt?: string;
  values?: GetCompanyCompanyIdPartMasterRowsFormContentsValues[];
}

/**
 * 파트마스터 단일 행 등록 - 요청
 * POST /api/company/{companyId}/part-master/rows
 */
export interface PostCompanyCompanyIdPartMasterRowsApiForm {
  companyId: string | number | null;

  values: PostCompanyCompanyIdPartMasterRowsApiFormValues[];
}
export interface PostCompanyCompanyIdPartMasterRowsApiFormValues {
  columnDefId: string;
  value?: string;
}

export const defaultPostCompanyCompanyIdPartMasterRowsApiForm: PostCompanyCompanyIdPartMasterRowsApiForm =
  {
    companyId: '',
    values: [],
  };

/**
 * 파트마스터 컬럼 정의 목록 조회 - 요청
 * GET /api/company/{companyId}/part-master/columns
 */
export interface GetCompanyCompanyIdPartMasterColumnsApiForm {
  companyId: string | number | null;
}

export const defaultGetCompanyCompanyIdPartMasterColumnsApiForm: GetCompanyCompanyIdPartMasterColumnsApiForm =
  {
    companyId: '',
  };

/**
 * 파트마스터 컬럼 정의 목록 조회 - 응답
 * GET /api/company/{companyId}/part-master/columns
 */
export interface GetCompanyCompanyIdPartMasterColumnsForm {
  id?: number;
  partMasterId?: number;
  label?: string;
  dataType?: string;
  createdAt?: string;
  updatedAt?: string;
}

/**
 * 파트마스터 컬럼 정의 추가 - 요청
 * POST /api/company/{companyId}/part-master/columns
 */
export interface PostCompanyCompanyIdPartMasterColumnsApiForm {
  companyId: string | number | null;

  columns: PostCompanyCompanyIdPartMasterColumnsApiFormColumns[];
}
export interface PostCompanyCompanyIdPartMasterColumnsApiFormColumns {
  label: string;
  dataType?: string;
}

export const defaultPostCompanyCompanyIdPartMasterColumnsApiForm: PostCompanyCompanyIdPartMasterColumnsApiForm =
  {
    companyId: '',
    columns: [],
  };

/**
 * 파트마스터 컬럼 non-null 값 개수 조회 - 요청
 * GET /api/company/{companyId}/part-master/columns/{columnDefId}/non-null-count
 */
export interface GetCompanyCompanyIdPartMasterColumnsColumnDefIdNonNullCountApiForm {
  companyId: string | number | null;
  columnDefId: string | number | null;
}

export const defaultGetCompanyCompanyIdPartMasterColumnsColumnDefIdNonNullCountApiForm: GetCompanyCompanyIdPartMasterColumnsColumnDefIdNonNullCountApiForm =
  {
    companyId: '',
    columnDefId: '',
  };

/**
 * 파트마스터 컬럼 non-null 값 개수 조회 - 응답
 * GET /api/company/{companyId}/part-master/columns/{columnDefId}/non-null-count
 */
export interface GetCompanyCompanyIdPartMasterColumnsColumnDefIdNonNullCountForm {
  columnDefId?: number;
  label?: string;
  nonNullCount?: number;
}

export interface PutCompanyCompanyIdPartMasterRowsRowIdFormValues {
  partMasterRowId?: number;
  columnDefId?: number;
  label?: string;
  dataType?: string;
  value?: string;
}

export interface PostCompanyCompanyIdPartMasterRowsFormValues {
  partMasterRowId?: number;
  columnDefId?: number;
  label?: string;
  dataType?: string;
  value?: string;
}
