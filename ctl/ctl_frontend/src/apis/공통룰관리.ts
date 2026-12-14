import {
  DeleteRulesIdApiForm,
  GetRulesApiForm,
  GetRulesDangerDegreesApiForm,
  PostRulesApiForm,
  PutRulesApiForm,
  PutRulesDangerDegreesApiForm,
  PutRulesRiskWeightsApiForm,
} from '../interfaces/공통룰관리';
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { buildSearchFieldQueryParams } from '../common/utils/searchField';

/**
 * 공통룰 목록 조회
 * GET /api/rules
 */
export async function getRulesApi(
  data?: GetRulesApiForm,
): Promise<DefaultResType> {
  try {
    const params = buildSearchFieldQueryParams(data);

    return await baseApi.get(`/api/rules`, {
      params,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 공통룰 단일 수정
 * PUT /api/rules
 */
export async function putRulesApi(
  data?: PutRulesApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.put(`/api/rules`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 공통룰 단일 등록
 * POST /api/rules
 */
export async function postRulesApi(
  data?: PostRulesApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(`/api/rules`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 공통룰 Risk Score·가중치 일괄 수정
 * PUT /api/rules/risk-weights
 */
export async function putRulesRiskWeightsApi(
  data?: PutRulesRiskWeightsApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.put(`/api/rules/risk-weights`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 공통 위험도 등급 조회
 * GET /api/rules/danger-degrees
 */
export async function getRulesDangerDegreesApi(
  data?: GetRulesDangerDegreesApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/rules/danger-degrees`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 공통 위험도 등급 저장
 * PUT /api/rules/danger-degrees
 */
export async function putRulesDangerDegreesApi(
  data?: PutRulesDangerDegreesApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.put(`/api/rules/danger-degrees`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 공통룰 단일 삭제
 * DELETE /api/rules/{id}
 */
export async function deleteRulesIdApi(
  data?: DeleteRulesIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.delete(`/api/rules/${data?.id}`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}
