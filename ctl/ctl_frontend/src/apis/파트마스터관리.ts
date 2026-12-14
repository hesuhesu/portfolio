import {
  DeleteCompanyCompanyIdPartMastersIdApiForm,
  GetCompanyCompanyIdPartMastersApiForm,
  GetCompanyCompanyIdPartMastersExportApiForm,
  GetCompanyCompanyIdPartMastersIdApiForm,
  GetCompanyPartMastersUploadTemplateApiForm,
  PostCompanyCompanyIdPartMastersApiForm,
  PostCompanyCompanyIdPartMastersUploadApiForm,
  PutCompanyCompanyIdPartMastersApiForm,
} from '../interfaces/파트마스터관리';
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 파트마스터 목록 조회
 * GET /api/company/{companyId}/part-masters
 */
export async function getCompanyCompanyIdPartMastersApi(
  data?: GetCompanyCompanyIdPartMastersApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/company/${data?.companyId}/part-masters`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 파트마스터 수정
 * PUT /api/company/{companyId}/part-masters
 */
export async function putCompanyCompanyIdPartMastersApi(
  data?: PutCompanyCompanyIdPartMastersApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.put(
      `/api/company/${data?.companyId}/part-masters`,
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
 * 파트마스터 등록
 * POST /api/company/{companyId}/part-masters
 */
export async function postCompanyCompanyIdPartMastersApi(
  data?: PostCompanyCompanyIdPartMastersApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(
      `/api/company/${data?.companyId}/part-masters`,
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
 * 파트마스터 엑셀 일괄 업로드
 * POST /api/company/{companyId}/part-masters/upload
 */
export async function postCompanyCompanyIdPartMastersUploadApi(
  data?: PostCompanyCompanyIdPartMastersUploadApiForm,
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
      `/api/company/${data?.companyId}/part-masters/upload`,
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
 * 파트마스터 상세 조회
 * GET /api/company/{companyId}/part-masters/{id}
 */
export async function getCompanyCompanyIdPartMastersIdApi(
  data?: GetCompanyCompanyIdPartMastersIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(
      `/api/company/${data?.companyId}/part-masters/${data?.id}`,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 파트마스터 삭제
 * DELETE /api/company/{companyId}/part-masters/{id}
 */
export async function deleteCompanyCompanyIdPartMastersIdApi(
  data?: DeleteCompanyCompanyIdPartMastersIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.delete(
      `/api/company/${data?.companyId}/part-masters/${data?.id}`,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 파트마스터 목록 엑셀 추출
 * GET /api/company/{companyId}/part-masters/export
 */
// @preserve-start
export async function getCompanyCompanyIdPartMastersExportApi(
  data?: GetCompanyCompanyIdPartMastersExportApiForm,
): Promise<Blob> {
  try {
    const { companyId, ...params } = data ?? {};
    const res = await baseApi.get(
      `/api/company/${companyId}/part-masters/export`,
      {
        params: Object.keys(params).length > 0 ? params : undefined,
        responseType: 'blob',
      },
    );
    return await handleBlob(res);
  } catch (err: any) {
    if (err?.response) {
      throw await handleBlob(err.response);
    }
    throw err;
  }
}
// @preserve-end

/**
 * 파트마스터 엑셀 업로드 양식 다운로드
 * GET /api/company/part-masters/upload/template
 */
export async function getCompanyPartMastersUploadTemplateApi(
  data?: GetCompanyPartMastersUploadTemplateApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/company/part-masters/upload/template`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}
