import {
  GetNewStatisticsChannelApiForm,
  PostNewStatisticsChannelApiForm,
  GetNewStatisticsChannelChannelIdApiForm,
  PostNewStatisticsChannelChannelIdApiForm,
  DeleteNewStatisticsChannelChannelIdApiForm,
  GetNewStatisticsChannelAllApiForm,
} from '../auto_interfaces/신규통계채널관리';

import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';
import { handleBlob } from './util/blob';

/**
 * 채널 목록 조회
 * GET /api/newStatistics/channel
 */
export async function getNewStatisticsChannelApi(
  data?: GetNewStatisticsChannelApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/newStatistics/channel`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 채널 등록
 * POST /api/newStatistics/channel
 */
export async function postNewStatisticsChannelApi(
  data?: PostNewStatisticsChannelApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(`/api/newStatistics/channel`, data, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 채널 상세 조회
 * GET /api/newStatistics/channel/{channelId}
 */
export async function getNewStatisticsChannelChannelIdApi(
  data?: GetNewStatisticsChannelChannelIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/newStatistics/channel/${data?.channelId}`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 채널 수정
 * POST /api/newStatistics/channel/{channelId}
 */
export async function postNewStatisticsChannelChannelIdApi(
  data?: PostNewStatisticsChannelChannelIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.post(
      `/api/newStatistics/channel/${data?.channelId}`,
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
 * 채널 삭제
 * DELETE /api/newStatistics/channel/{channelId}
 */
export async function deleteNewStatisticsChannelChannelIdApi(
  data?: DeleteNewStatisticsChannelChannelIdApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.delete(
      `/api/newStatistics/channel/${data?.channelId}`,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 전체 채널 및 플랫폼 통합 조회
 * GET /api/newStatistics/channel/all
 */
export async function getNewStatisticsChannelAllApi(
  data?: GetNewStatisticsChannelAllApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/newStatistics/channel/all`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}
