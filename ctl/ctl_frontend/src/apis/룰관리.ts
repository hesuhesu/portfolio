import {
  DeleteCompanyCompanyIdRulesIdApiForm,
  GetCompanyCompanyIdRulesApiForm,
  GetCompanyCompanyIdRulesDangerDegreesApiForm,
  GetCompanyCompanyIdRulesIdApiForm,
  PostCompanyCompanyIdRulesApiForm,
  PutCompanyCompanyIdRulesApiForm,
  PutCompanyCompanyIdRulesDangerDegreesApiForm,
} from '../interfaces/룰관리';
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { buildSearchFieldQueryParams } from '../common/utils/searchField';

/**
 * 룰 목록 조회
 * GET /api/company/{companyId}/rules
 */
export async function getCompanyCompanyIdRulesApi(
  data?: GetCompanyCompanyIdRulesApiForm,
): Promise<DefaultResType> {
  try {
    // 빈 startDate/endDate/sortBy 등은 LocalDate 바인딩·불필요 쿼리 방지를 위해 제외
    const params = buildSearchFieldQueryParams(data);

    return await baseApi.get(`/api/company/${data?.companyId}/rules`, {
      params,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 룰 단일 수정
 * PUT /api/company/{companyId}/rules
 */
export async function putCompanyCompanyIdRulesApi(
  data?: PutCompanyCompanyIdRulesApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.put(`/api/company/${data?.companyId}/rules`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 룰 단일 등록
 * POST /api/company/{companyId}/rules
 */
export async function postCompanyCompanyIdRulesApi(
  data?: PostCompanyCompanyIdRulesApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(`/api/company/${data?.companyId}/rules`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 업체 위험도 등급 조회
 * GET /api/company/{companyId}/rules/danger-degrees
 */
export async function getCompanyCompanyIdRulesDangerDegreesApi(
  data?: GetCompanyCompanyIdRulesDangerDegreesApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(
      `/api/company/${data?.companyId}/rules/danger-degrees`,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 업체 위험도 등급 저장
 * PUT /api/company/{companyId}/rules/danger-degrees
 */
export async function putCompanyCompanyIdRulesDangerDegreesApi(
  data?: PutCompanyCompanyIdRulesDangerDegreesApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.put(
      `/api/company/${data?.companyId}/rules/danger-degrees`,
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
 * 룰 단일 상세 조회
 * GET /api/company/{companyId}/rules/{id}
 */
export async function getCompanyCompanyIdRulesIdApi(
  data?: GetCompanyCompanyIdRulesIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(
      `/api/company/${data?.companyId}/rules/${data?.id}`,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 룰 단일 삭제
 * DELETE /api/company/{companyId}/rules/{id}
 */
export async function deleteCompanyCompanyIdRulesIdApi(
  data?: DeleteCompanyCompanyIdRulesIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.delete(
      `/api/company/${data?.companyId}/rules/${data?.id}`,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}
