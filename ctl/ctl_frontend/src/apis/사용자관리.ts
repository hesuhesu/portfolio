import {
  GetMemberApiForm,
  GetMemberDepartmentsApiForm,
  GetMemberDetailApiForm,
  GetMemberExportApiForm,
  GetMemberPositionsApiForm,
  PatchMemberPasswordApiForm,
  PostMemberApiForm,
  PutMemberApiForm,
} from '../interfaces/사용자관리';
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { serializeSearchFieldParam } from '../common/utils/searchField';
import { handleBlob } from './util/blob';

/**
 * 사용자 목록 조회
 * GET /api/member
 */
export async function getMemberApi(
  data?: GetMemberApiForm,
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

    return await baseApi.get(`/api/member`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 사용자 세부정보 수정
 * PUT /api/member
 */
export async function putMemberApi(
  data?: PutMemberApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.put(`/api/member`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 사용자 추가
 * POST /api/member
 */
export async function postMemberApi(
  data?: PostMemberApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(`/api/member`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 비밀번호 초기화
 * PATCH /api/member/password
 */
export async function patchMemberPasswordApi(
  data?: PatchMemberPasswordApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.patch(`/api/member/password`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 직책 조회
 * GET /api/member/positions
 */
export async function getMemberPositionsApi(
  data?: GetMemberPositionsApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/member/positions`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 사용자 목록 엑셀 추출
 * GET /api/member/export
 */
// @preserve-start
export async function getMemberExportApi(
  data?: GetMemberExportApiForm,
): Promise<Blob> {
  try {
    const res = await baseApi.get(`/api/member/export`, {
      params: data ? { ...data } : undefined,
      responseType: 'blob',
    });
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
 * 사용자 세부정보 조회
 * GET /api/member/detail
 */
export async function getMemberDetailApi(
  data?: GetMemberDetailApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/member/detail`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 부서 조회
 * GET /api/member/departments
 */
export async function getMemberDepartmentsApi(
  data?: GetMemberDepartmentsApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/member/departments`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}
