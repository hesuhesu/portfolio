import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

/**
 * 비밀번호 변경
 * PATCH /api/manage/password
 */
export async function patchManagePasswordApi(
  data?: PatchManagePasswordApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.patch(`/api/manage/password`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 비밀번호 등록[영업 스태프 용]
 * POST /api/manage/password/sales/user
 */
export async function postManagePasswordSalesUserApi(
  data?: PostManagePasswordSalesUserApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(`/api/manage/password/sales/user`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

/**
 * 비밀번호 재설정 - 인증절차 안 거침
 * POST /api/manage/password/refresh
 */
export async function postManagePasswordRefreshApi(
  data?: PostManagePasswordRefreshApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(`/api/manage/password/refresh`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    return err.response;
  }
}

import {
  PatchManagePasswordApiForm,
  PostManagePasswordRefreshApiForm,
  PostManagePasswordSalesUserApiForm,
} from '../interfaces/비밀번호관리';
