import { useQuery } from '@tanstack/react-query';
import { GetNewStatisticsChannelChannelIdApiForm } from '../../auto_interfaces/신규통계채널관리';
import { getNewStatisticsChannelChannelIdApi } from '../../auto_apis/신규통계채널관리';

/**
 * 채널 상세 조회
 * GET /api/newStatistics/channel/{channelId}
 * Hook: useGetNewStatisticsChannelChannelId
 */
export const useGetNewStatisticsChannelChannelId = (
  data?: GetNewStatisticsChannelChannelIdApiForm,
) => {
  return useQuery({
    queryKey: ['getNewStatisticsChannelChannelId', data],
    queryFn: () => getNewStatisticsChannelChannelIdApi(data),
    enabled: !!data?.channelId,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
