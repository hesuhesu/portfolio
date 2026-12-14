/**
 * 채널 목록 조회 - 요청
 * GET /api/newStatistics/channel
 */
export interface GetNewStatisticsChannelApiForm {}

/**
 * 채널 목록 조회 - 응답
 * GET /api/newStatistics/channel
 */
export interface GetNewStatisticsChannelForm {
  list: GetNewStatisticsChannelFormList[];
  total: number;
}

/**
 * 채널 등록 - 요청
 * POST /api/newStatistics/channel
 */
export interface PostNewStatisticsChannelApiForm {
  name: string | null;
}

export const defaultPostNewStatisticsChannelApiForm: PostNewStatisticsChannelApiForm =
  {
    name: '',
  };

/**
 * 채널 상세 조회 - 요청
 * GET /api/newStatistics/channel/{channelId}
 */
export interface GetNewStatisticsChannelChannelIdApiForm {
  channelId: string | number;
}

export const defaultGetNewStatisticsChannelChannelIdApiForm: GetNewStatisticsChannelChannelIdApiForm =
  {
    channelId: '',
  };

/**
 * 채널 상세 조회 - 응답
 * GET /api/newStatistics/channel/{channelId}
 */
export interface GetNewStatisticsChannelChannelIdForm {
  newStatisticsChannelId: number;
  name: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 채널 수정 - 요청
 * POST /api/newStatistics/channel/{channelId}
 */
export interface PostNewStatisticsChannelChannelIdApiForm {
  channelId: string | number;

  name: string | null;
}

export const defaultPostNewStatisticsChannelChannelIdApiForm: PostNewStatisticsChannelChannelIdApiForm =
  {
    channelId: '',
    name: '',
  };

/**
 * 채널 삭제 - 요청
 * DELETE /api/newStatistics/channel/{channelId}
 */
export interface DeleteNewStatisticsChannelChannelIdApiForm {
  channelId: number | null;
}

export const defaultDeleteNewStatisticsChannelChannelIdApiForm: DeleteNewStatisticsChannelChannelIdApiForm =
  {
    channelId: null,
  };

export interface GetNewStatisticsChannelFormList {
  newStatisticsChannelId: number;
  name: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * 전체 채널 및 플랫폼 통합 조회 - 요청
 * GET /api/newStatistics/channel/all
 */
export interface GetNewStatisticsChannelAllApiForm {}

/**
 * 전체 채널 및 플랫폼 통합 조회 - 응답
 * GET /api/newStatistics/channel/all
 */
export interface GetNewStatisticsChannelAllForm {
  channelId: number;
  channelName: string;
  platforms: GetNewStatisticsChannelAllFormPlatforms[];
}

export interface GetNewStatisticsChannelAllFormPlatforms {
  platformId: number;
  platformName: string;
}
