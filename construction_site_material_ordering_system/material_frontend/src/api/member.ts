import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  GetMemberApiForm,
  PostMemberApiForm,
  PutMemberIdApiForm,
  PutMemberRoleApiForm,
  PutBulkMemberExposureApiForm,
} from '../interface/member';

const url = '/api/member';

/**
 * 승인, 거절
 * DELETE /api/member/{id}
 */
export async function deleteMemberIdApi({
  id,
  siteId,
  teamId,
  status,
}: {
  id: number;
  siteId: number;
  teamId: number | null;
  status: string;
}): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/${id}`, {
      data: { status: status, siteId: siteId, teamId: teamId },
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 멤버 상세 조회
 * GET /api/member/{id}
 */
export async function getMemberIdApi({
  id,
  siteId,
  teamId,
}: {
  id: number;
  siteId: number;
  teamId: number | null;
}): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${id}`, {
      params: { siteId: siteId, teamId: teamId },
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 멤버 목록 조회
 * GET /api/member
 */
export async function getMemberApi(
  data: GetMemberApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(url, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 멤버 등록
 * POST /api/member
 */
export async function postMemberApi(
  data: PostMemberApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(url, data);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 멤버 수정
 * PUT /api/member/{id}
 */
export async function putMemberIdApi(
  data: PutMemberIdApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/${data.id}`, data);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 멤버 수정
 * PUT /api/member/role
 */
export async function putMemberRoleApi(
  data: PutMemberRoleApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/role`, data);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 노출 권한 일괄 수정 (Lv4/Lv5)
 * PUT /api/member/role/bulk-exposure
 */
export async function putBulkMemberExposureApi(
  data: PutBulkMemberExposureApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/role/bulk-exposure`, data);
  } catch (err: any) {
    return err?.response;
  }
}
