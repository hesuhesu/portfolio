import {
  DeleteSpecialsCompanyInstructionsIdApiForm,
  GetSpecialsCompanyInstructionsApiForm,
  PostSpecialsCompanyInstructionsApiForm,
  PutSpecialsCompanyInstructionsApiForm,
} from '../interfaces/업체지시사항';
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { serializeSearchFieldParam } from '../common/utils/searchField';

/**
 * 업체 지시사항 목록 조회
 * GET /api/specials/company-instructions
 */
export async function getSpecialsCompanyInstructionsApi(
  data?: GetSpecialsCompanyInstructionsApiForm,
): Promise<DefaultResType> {
  try {
    const { searchField, ...rest } = data ?? {};
    const searchFieldParam = serializeSearchFieldParam(searchField);

    const queryConfig = {
      params: {
        ...rest,
        ...(searchFieldParam ? { searchField: searchFieldParam } : {}),
      },
    };

    return await baseApi.get(`/api/specials/company-instructions`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 업체 지시사항 수정
 * PUT /api/specials/company-instructions
 */
export async function putSpecialsCompanyInstructionsApi(
  data?: PutSpecialsCompanyInstructionsApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.put(`/api/specials/company-instructions`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 업체 지시사항 등록
 * POST /api/specials/company-instructions
 */
export async function postSpecialsCompanyInstructionsApi(
  data?: PostSpecialsCompanyInstructionsApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(`/api/specials/company-instructions`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 업체 지시사항 삭제
 * DELETE /api/specials/company-instructions/{id}
 */
export async function deleteSpecialsCompanyInstructionsIdApi(
  data?: DeleteSpecialsCompanyInstructionsIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.delete(
      `/api/specials/company-instructions/${data?.id}`,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}
