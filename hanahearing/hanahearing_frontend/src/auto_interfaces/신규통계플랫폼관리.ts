/**
 * 플랫폼 목록 조회 - 요청
 * GET /api/newStatistics/platform
 */
export interface GetNewStatisticsPlatformApiForm {
  channelId: number | null;
}

export const defaultGetNewStatisticsPlatformApiForm: GetNewStatisticsPlatformApiForm =
  {
    channelId: null,
  };

/**
 * 플랫폼 목록 조회 - 응답
 * GET /api/newStatistics/platform
 */
export interface GetNewStatisticsPlatformForm {
  list: GetNewStatisticsPlatformFormList[];
  total: number;
}

/**
 * 플랫폼 등록 - 요청
 * POST /api/newStatistics/platform
 */
export interface PostNewStatisticsPlatformApiForm {
  newStatisticsChannelId: number | null;
  name: string | null;
}

export const defaultPostNewStatisticsPlatformApiForm: PostNewStatisticsPlatformApiForm =
  {
    newStatisticsChannelId: null,
    name: '',
  };

/**
 * 플랫폼 상세 조회 - 요청
 * GET /api/newStatistics/platform/{platformId}
 */
export interface GetNewStatisticsPlatformPlatformIdApiForm {
  platformId: string | number;
}

export const defaultGetNewStatisticsPlatformPlatformIdApiForm: GetNewStatisticsPlatformPlatformIdApiForm =
  {
    platformId: '',
  };

/**
 * 플랫폼 상세 조회 - 응답
 * GET /api/newStatistics/platform/{platformId}
 */
export interface GetNewStatisticsPlatformPlatformIdForm {
  newStatisticsPlatformId: number;
  newStatisticsChannelId: number;
  channelName: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 플랫폼 수정 - 요청
 * POST /api/newStatistics/platform/{platformId}
 */
export interface PostNewStatisticsPlatformPlatformIdApiForm {
  platformId: number | null;

  newStatisticsChannelId: number | null;
  name: string | null;
}

export const defaultPostNewStatisticsPlatformPlatformIdApiForm: PostNewStatisticsPlatformPlatformIdApiForm =
  {
    platformId: null,
    newStatisticsChannelId: null,
    name: '',
  };

/**
 * 플랫폼 삭제 - 요청
 * DELETE /api/newStatistics/platform/{platformId}
 */
export interface DeleteNewStatisticsPlatformPlatformIdApiForm {
  platformId: number | null;
}

export const defaultDeleteNewStatisticsPlatformPlatformIdApiForm: DeleteNewStatisticsPlatformPlatformIdApiForm =
  {
    platformId: null,
  };

export interface GetNewStatisticsPlatformFormList {
  newStatisticsPlatformId: number;
  newStatisticsChannelId: number;
  channelName: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}
