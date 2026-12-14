import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  GetTeamApiForm,
  PostTeamApiForm,
  PutTeamIdApiForm,
} from '../interface/team';

const url = '/api/team';

/**
 * 팀 삭제
 * DELETE /api/team/{id}
 */
export async function deleteTeamIdApi(id: number): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/${id}`);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 팀 상세 조회
 * GET /api/team/{id}
 */
export async function getTeamIdApi(id: number): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${id}`);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 팀 목록 조회
 * GET /api/team
 */
export async function getTeamApi(
  data: GetTeamApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(url, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 팀 등록
 * POST /api/team
 */
export async function postTeamApi(
  data: PostTeamApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(url, {
      siteId: data.siteId,
      teamName: data.teamName,
      description: data.description,
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 팀 등록
 * POST /api/team
 */
export async function postTeamEnterTeamApi({
  job,
  teamId,
  siteId,
}: {
  job: string;
  teamId: number | null;
  siteId: number | null;
}): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/enterTeam`, {
      job: job,
      teamId: teamId,
      siteId: siteId,
    });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 팀 수정
 * PUT /api/team/{id}
 */
export async function putTeamIdApi(
  data: PutTeamIdApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/${data.id}`, data);
  } catch (err: any) {
    return err?.response;
  }
}
