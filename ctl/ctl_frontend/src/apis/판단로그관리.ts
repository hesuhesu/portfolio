import {
  DeleteCompanyCompanyIdDecisionLogsIdApiForm,
  GetCompanyCompanyIdDecisionLogsApiForm,
  GetCompanyCompanyIdDecisionLogsExportApiForm,
  GetCompanyCompanyIdDecisionLogsIdApiForm,
  PostCompanyCompanyIdDecisionLogsApiForm,
  PutCompanyCompanyIdDecisionLogsApiForm,
} from '../interfaces/판단로그관리';
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { buildSearchFieldQueryParams } from '../common/utils/searchField';
import { handleBlob } from './util/blob';

/**
 * 판단로그 목록 조회
 * GET /api/company/{companyId}/decision-logs
 */
export async function getCompanyCompanyIdDecisionLogsApi(
  data?: GetCompanyCompanyIdDecisionLogsApiForm,
): Promise<DefaultResType> {
  try {
    const params = buildSearchFieldQueryParams(data);

    return await baseApi.get(`/api/company/${data?.companyId}/decision-logs`, {
      params,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 판단로그 목록 엑셀 추출
 * GET /api/company/{companyId}/decision-logs/export
 */
// @preserve-start
export async function getCompanyCompanyIdDecisionLogsExportApi(
  data?: GetCompanyCompanyIdDecisionLogsExportApiForm,
): Promise<Blob> {
  try {
    const params = buildSearchFieldQueryParams(data);
    const res = await baseApi.get(
      `/api/company/${data?.companyId}/decision-logs/export`,
      {
        params,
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
 * 판단로그 상세 조회
 * GET /api/company/{companyId}/decision-logs/{id}
 */
export async function getCompanyCompanyIdDecisionLogsIdApi(
  data?: GetCompanyCompanyIdDecisionLogsIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(
      `/api/company/${data?.companyId}/decision-logs/${data?.id}`,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 판단로그 등록
 * POST /api/company/{companyId}/decision-logs
 */
export async function postCompanyCompanyIdDecisionLogsApi(
  data?: PostCompanyCompanyIdDecisionLogsApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(
      `/api/company/${data?.companyId}/decision-logs`,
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
 * 판단로그 수정
 * PUT /api/company/{companyId}/decision-logs
 */
export async function putCompanyCompanyIdDecisionLogsApi(
  data?: PutCompanyCompanyIdDecisionLogsApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.put(
      `/api/company/${data?.companyId}/decision-logs`,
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
 * 판단로그 삭제
 * DELETE /api/company/{companyId}/decision-logs/{id}
 */
export async function deleteCompanyCompanyIdDecisionLogsIdApi(
  data?: DeleteCompanyCompanyIdDecisionLogsIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.delete(
      `/api/company/${data?.companyId}/decision-logs/${data?.id}`,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}
