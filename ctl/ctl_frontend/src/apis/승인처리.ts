import {
  GetApprovalDocumentsApiForm,
  GetApprovalDocumentsIdApiForm,
  GetApprovalDocumentsIdMembersApiForm,
  PostApprovalDocumentsIdApproveApiForm,
  PostApprovalDocumentsIdEmergencyApiForm,
  PostApprovalDocumentsIdRequestApiForm,
} from '../interfaces/승인처리';
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { serializeSearchFieldParam } from '../common/utils/searchField';

/**
 * 승인 요청
 * POST /api/approval/documents/{id}/request
 */
export async function postApprovalDocumentsIdRequestApi(
  data?: PostApprovalDocumentsIdRequestApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(
      `/api/approval/documents/${data?.id}/request`,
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
 * 승인 처리
 * POST /api/approval/documents/{id}/approve
 */
export async function postApprovalDocumentsIdApproveApi(
  data?: PostApprovalDocumentsIdApproveApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(`/api/approval/documents/${data?.id}/approve`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 긴급건 요청
 * POST /api/approval/documents/{id}/emergency
 */
export async function postApprovalDocumentsIdEmergencyApi(
  data?: PostApprovalDocumentsIdEmergencyApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(
      `/api/approval/documents/${data?.id}/emergency`,
      undefined,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 승인 문서 목록 조회
 * GET /api/approval/documents
 */
export async function getApprovalDocumentsApi(
  data?: GetApprovalDocumentsApiForm,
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

    return await baseApi.get(`/api/approval/documents`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 승인 문서 상세 조회
 * GET /api/approval/documents/{id}
 */
export async function getApprovalDocumentsIdApi(
  data?: GetApprovalDocumentsIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/approval/documents/${data?.id}`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 결재 대상자 목록 조회
 * GET /api/approval/documents/{id}/members
 */
export async function getApprovalDocumentsIdMembersApi(
  data?: GetApprovalDocumentsIdMembersApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/approval/documents/${data?.id}/members`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}
