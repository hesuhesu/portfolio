import {
  DeleteCompanyCompanyIdInstructionsIdApiForm,
  GetCompanyCompanyIdInstructionsApiForm,
  GetCompanyCompanyIdInstructionsIdApiForm,
  PostCompanyCompanyIdInstructionsApiForm,
  PutCompanyCompanyIdInstructionsApiForm,
} from '../interfaces/요청사항(지시사항)관리';
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { buildSearchFieldQueryParams } from '../common/utils/searchField';

/**
 * 지시사항 목록 조회
 * GET /api/company/{companyId}/instructions
 */
export async function getCompanyCompanyIdInstructionsApi(
  data?: GetCompanyCompanyIdInstructionsApiForm,
): Promise<DefaultResType> {
  try {
    const companyId = data?.companyId;
    const params = buildSearchFieldQueryParams(data);

    return await baseApi.get(`/api/company/${companyId}/instructions`, {
      params: Object.keys(params).length > 0 ? params : undefined,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 지시사항 수정
 * PUT /api/company/{companyId}/instructions
 */
export async function putCompanyCompanyIdInstructionsApi(
  data?: PutCompanyCompanyIdInstructionsApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.put(
      `/api/company/${data?.companyId}/instructions`,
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
 * 지시사항 등록
 * POST /api/company/{companyId}/instructions
 */
export async function postCompanyCompanyIdInstructionsApi(
  data?: PostCompanyCompanyIdInstructionsApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(
      `/api/company/${data?.companyId}/instructions`,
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
 * 지시사항 상세 조회
 * GET /api/company/{companyId}/instructions/{id}
 */
export async function getCompanyCompanyIdInstructionsIdApi(
  data?: GetCompanyCompanyIdInstructionsIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(
      `/api/company/${data?.companyId}/instructions/${data?.id}`,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 지시사항 삭제
 * DELETE /api/company/{companyId}/instructions/{id}
 */
export async function deleteCompanyCompanyIdInstructionsIdApi(
  data?: DeleteCompanyCompanyIdInstructionsIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.delete(
      `/api/company/${data?.companyId}/instructions/${data?.id}`,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}
