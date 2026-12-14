import { useQuery } from '@tanstack/react-query';
import { GetNewStatisticsChannelApiForm } from '../../auto_interfaces/신규통계채널관리';
import { getNewStatisticsChannelApi } from '../../auto_apis/신규통계채널관리';

/**
 * 채널 목록 조회
 * GET /api/newStatistics/channel
 * Hook: useGetNewStatisticsChannel
 */
export const useGetNewStatisticsChannel = (
  data?: GetNewStatisticsChannelApiForm,
) => {
  return useQuery({
    queryKey: ['getNewStatisticsChannel', data],
    queryFn: () => getNewStatisticsChannelApi(data),
    enabled: true,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
