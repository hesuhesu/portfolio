import {
  GetNewStatisticsPlatformApiForm,
  PostNewStatisticsPlatformApiForm,
  GetNewStatisticsPlatformPlatformIdApiForm,
  PostNewStatisticsPlatformPlatformIdApiForm,
  DeleteNewStatisticsPlatformPlatformIdApiForm,
} from '../auto_interfaces/신규통계플랫폼관리';

import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 플랫폼 목록 조회
 * GET /api/newStatistics/platform
 */
export async function getNewStatisticsPlatformApi(
  data?: GetNewStatisticsPlatformApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {
      params: data ? { ...data } : undefined,
    };

    return await baseApi.get(`/api/newStatistics/platform`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 플랫폼 등록
 * POST /api/newStatistics/platform
 */
export async function postNewStatisticsPlatformApi(
  data?: PostNewStatisticsPlatformApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(`/api/newStatistics/platform`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 플랫폼 상세 조회
 * GET /api/newStatistics/platform/{platformId}
 */
export async function getNewStatisticsPlatformPlatformIdApi(
  data?: GetNewStatisticsPlatformPlatformIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(
      `/api/newStatistics/platform/${data?.platformId}`,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 플랫폼 수정
 * POST /api/newStatistics/platform/{platformId}
 */
export async function postNewStatisticsPlatformPlatformIdApi(
  data?: PostNewStatisticsPlatformPlatformIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(
      `/api/newStatistics/platform/${data?.platformId}`,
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
 * 플랫폼 삭제
 * DELETE /api/newStatistics/platform/{platformId}
 */
export async function deleteNewStatisticsPlatformPlatformIdApi(
  data?: DeleteNewStatisticsPlatformPlatformIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.delete(
      `/api/newStatistics/platform/${data?.platformId}`,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}
