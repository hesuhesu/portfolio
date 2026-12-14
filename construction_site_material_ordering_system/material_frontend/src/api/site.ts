import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  GetSiteAllApiForm,
  GetSiteApiForm,
  GetSiteCompanyApiForm,
  GetSiteV2ApiForm,
  PostSiteApiForm,
  PutSiteIdApiForm,
} from '../interface/site';

const url = '/api/site';

/**
 * 현장 삭제
 * DELETE /api/site/{id}
 */
export async function deleteSiteIdApi({
  id,
  status,
}: {
  id: number;
  status: string;
}): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/${id}`, { data: { status: status } });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 현장 상세 조회
 * GET /api/site/{id}
 */
export async function getSiteIdApi(id: number): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/${id}`);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 현장 목록 조회
 * GET /api/site
 */
export async function getSiteApi(
  data: GetSiteApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(url, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 내 현장 리스트 조회(내 회사의 현장 조회)
 * GET /api/site/v2
 */
export async function getSiteV2Api(
  data: GetSiteV2ApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/v2`, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 회사별 현장 리스트 조회
 * GET /api/site/company
 */
export async function getSiteCompanyApi(
  data: GetSiteCompanyApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/company`, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 현장 리스트 조회
 * GET /api/site/company
 */
export async function getSiteAllApi(
  data: GetSiteAllApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/all`, { params: data });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 현장 등록
 * POST /api/site
 */
export async function postSiteApi(
  data: PostSiteApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(url, data);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 로그인 현장 등록
 * POST /api/site
 */
export async function postSiteEnterSiteApi({
  job,
  siteId,
}: {
  job: string;
  siteId: number | null;
}): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/enterSite`, { job: job, siteId: siteId });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 현장 수정
 * PUT /api/site/{id}
 */
export async function putSiteIdApi(
  data: PutSiteIdApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/${data.id}`, data);
  } catch (err: any) {
    return err?.response;
  }
}
