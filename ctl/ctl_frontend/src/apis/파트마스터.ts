import {
  DeleteCompanyCompanyIdPartMasterColumnsColumnDefIdApiForm,
  DeleteCompanyCompanyIdPartMasterRowsRowIdApiForm,
  GetCompanyCompanyIdPartMasterColumnsApiForm,
  GetCompanyCompanyIdPartMasterColumnsColumnDefIdNonNullCountApiForm,
  GetCompanyCompanyIdPartMasterRowsApiForm,
  PostCompanyCompanyIdPartMasterColumnsApiForm,
  PostCompanyCompanyIdPartMasterRowsApiForm,
  PostCompanyCompanyIdPartMasterUploadApiForm,
  PutCompanyCompanyIdPartMasterColumnsColumnDefIdApiForm,
  PutCompanyCompanyIdPartMasterRowsRowIdApiForm,
} from '../interfaces/파트마스터';
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { buildSearchFieldQueryParams } from '../common/utils/searchField';

/**
 * 파트마스터 단일 행 수정
 * PUT /api/company/{companyId}/part-master/rows/{rowId}
 */
export async function putCompanyCompanyIdPartMasterRowsRowIdApi(
  data?: PutCompanyCompanyIdPartMasterRowsRowIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.put(
      `/api/company/${data?.companyId}/part-master/rows/${data?.rowId}`,
      data,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 파트마스터 단일 행 삭제
 * DELETE /api/company/{companyId}/part-master/rows/{rowId}
 */
export async function deleteCompanyCompanyIdPartMasterRowsRowIdApi(
  data?: DeleteCompanyCompanyIdPartMasterRowsRowIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.delete(
      `/api/company/${data?.companyId}/part-master/rows/${data?.rowId}`,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 파트마스터 컬럼 정의 라벨 수정
 * PUT /api/company/{companyId}/part-master/columns/{columnDefId}
 */
export async function putCompanyCompanyIdPartMasterColumnsColumnDefIdApi(
  data?: PutCompanyCompanyIdPartMasterColumnsColumnDefIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.put(
      `/api/company/${data?.companyId}/part-master/columns/${data?.columnDefId}`,
      data,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 파트마스터 컬럼 정의 삭제
 * DELETE /api/company/{companyId}/part-master/columns/{columnDefId}
 */
export async function deleteCompanyCompanyIdPartMasterColumnsColumnDefIdApi(
  data?: DeleteCompanyCompanyIdPartMasterColumnsColumnDefIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.delete(
      `/api/company/${data?.companyId}/part-master/columns/${data?.columnDefId}`,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 파트마스터 엑셀 업로드
 * POST /api/company/{companyId}/part-master/upload
 */
export async function postCompanyCompanyIdPartMasterUploadApi(
  data?: PostCompanyCompanyIdPartMasterUploadApiForm,
): Promise<DefaultResType> {
  try {
    const formData = new FormData();
    Object.entries(data || {}).forEach(([k, v]) => {
      if (Array.isArray(v)) {
        v.forEach((val) => {
          if (
            typeof val === 'object' &&
            !(val instanceof File) &&
            !(val instanceof Blob)
          ) {
            formData.append(k, JSON.stringify(val));
          } else {
            formData.append(k, val as any);
          }
        });
      } else if (v !== undefined && v !== null) {
        if (
          typeof v === 'object' &&
          !(v instanceof File) &&
          !(v instanceof Blob)
        ) {
          formData.append(k, JSON.stringify(v));
        } else {
          formData.append(k, v as any);
        }
      }
    });

    const queryConfig = {
      headers: { 'Content-Type': 'multipart/form-data' },
    };

    return await baseApi.post(
      `/api/company/${data?.companyId}/part-master/upload`,
      formData,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 파트마스터 데이터 목록 조회
 * GET /api/company/{companyId}/part-master/rows
 */
export async function getCompanyCompanyIdPartMasterRowsApi(
  data?: GetCompanyCompanyIdPartMasterRowsApiForm,
): Promise<DefaultResType> {
  try {
    const params = buildSearchFieldQueryParams(data);

    return await baseApi.get(
      `/api/company/${data?.companyId}/part-master/rows`,
      {
        params,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 파트마스터 단일 행 등록
 * POST /api/company/{companyId}/part-master/rows
 */
export async function postCompanyCompanyIdPartMasterRowsApi(
  data?: PostCompanyCompanyIdPartMasterRowsApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(
      `/api/company/${data?.companyId}/part-master/rows`,
      data,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 파트마스터 컬럼 정의 목록 조회
 * GET /api/company/{companyId}/part-master/columns
 */
export async function getCompanyCompanyIdPartMasterColumnsApi(
  data?: GetCompanyCompanyIdPartMasterColumnsApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(
      `/api/company/${data?.companyId}/part-master/columns`,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 파트마스터 컬럼 정의 추가
 * POST /api/company/{companyId}/part-master/columns
 */
export async function postCompanyCompanyIdPartMasterColumnsApi(
  data?: PostCompanyCompanyIdPartMasterColumnsApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(
      `/api/company/${data?.companyId}/part-master/columns`,
      data,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 파트마스터 컬럼 non-null 값 개수 조회
 * GET /api/company/{companyId}/part-master/columns/{columnDefId}/non-null-count
 */
export async function getCompanyCompanyIdPartMasterColumnsColumnDefIdNonNullCountApi(
  data?: GetCompanyCompanyIdPartMasterColumnsColumnDefIdNonNullCountApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(
      `/api/company/${data?.companyId}/part-master/columns/${data?.columnDefId}/non-null-count`,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}
