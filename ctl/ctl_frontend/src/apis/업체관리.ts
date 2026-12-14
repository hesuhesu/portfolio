import {
  DeleteCompanyIdApiForm,
  GetCompanyApiForm,
  GetCompanyIdApiForm,
  PostCompanyApiForm,
  PutCompanyApiForm,
} from '../interfaces/업체관리';
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

/**
 * 업체 목록 조회
 * GET /api/company
 */
export async function getCompanyApi(
  data?: GetCompanyApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/company`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 업체 수정
 * PUT /api/company
 */
export async function putCompanyApi(
  data?: PutCompanyApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.put(`/api/company`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 업체 등록
 * POST /api/company
 */
export async function postCompanyApi(
  data?: PostCompanyApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(`/api/company`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 업체 상세 조회
 * GET /api/company/{id}
 */
export async function getCompanyIdApi(
  data?: GetCompanyIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/company/${data?.id}`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 업체 삭제
 * DELETE /api/company/{id}
 */
export async function deleteCompanyIdApi(
  data?: DeleteCompanyIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.delete(`/api/company/${data?.id}`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}
