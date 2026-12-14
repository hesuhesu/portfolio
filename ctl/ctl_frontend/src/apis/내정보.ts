import { GetMyApiForm, PutMyApiForm } from '../interfaces/내정보';
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

/**
 * 내정보 조회
 * GET /api/my
 */
export async function getMyApi(data?: GetMyApiForm): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/my`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 내정보 수정
 * PUT /api/my
 */
export async function putMyApi(data?: PutMyApiForm): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.put(`/api/my`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}
