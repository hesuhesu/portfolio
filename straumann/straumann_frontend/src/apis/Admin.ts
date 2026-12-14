import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import {
  PostAdminPasswordApiForm,
  PostAdminVerifyApiForm,
} from '../interfaces/Admin';

/**
 * admin 계정 검증
 * POST /api/admin/verify
 */
export async function postAdminVerifyApi(
  data: PostAdminVerifyApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`/api/admin/verify`, data);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * admin 계정 비밀번호 변경
 * POST /api/admin/password
 */
export async function postAdminPasswordApi(
  data: PostAdminPasswordApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`/api/admin/password`, data);
  } catch (err: any) {
    return err?.response;
  }
}
