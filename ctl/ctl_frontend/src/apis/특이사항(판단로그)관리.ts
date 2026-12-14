import {
  DeleteCompanyCompanyIdDecisionLogsIdApiForm,
  GetCompanyCompanyIdDecisionLogsApiForm,
  GetCompanyCompanyIdDecisionLogsIdApiForm,
  PostCompanyCompanyIdDecisionLogsApiForm,
  PutCompanyCompanyIdDecisionLogsApiForm,
} from '../interfaces/특이사항(판단로그)관리';
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

/**
 * 판단로그 목록 조회
 * GET /api/company/{companyId}/decision-logs
 */
export async function getCompanyCompanyIdDecisionLogsApi(
  data?: GetCompanyCompanyIdDecisionLogsApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/company/${data?.companyId}/decision-logs`, {
      ...queryConfig,
    });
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
