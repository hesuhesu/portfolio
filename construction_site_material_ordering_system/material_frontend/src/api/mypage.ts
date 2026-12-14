import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

const url = '/api/mypage';

/**
 * 나의 정보
 * GET /api/mypage
 */
export async function getMyPageApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(url);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 마이페이지 ceo명 변경
 * PATCH /api/mypage/ceo/name
 */
export async function patchMyPageCeoNameApi(
  ceoname: string,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(`${url}/ceo/name`, { ceoname: ceoname });
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 나의 권한(어디 회사 대표인지, 어디 현장 관리자인지, 어디 현장의 팀의 구성원인지)
 * GET /api/mypage/role/list
 */
export async function getMyPageRoleListApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/role/list`);
  } catch (err: any) {
    return err?.response;
  }
}
