import { useQuery } from '@tanstack/react-query';
import { GetNewStatisticsChannelAllApiForm } from '../../auto_interfaces/신규통계채널관리';
import { getNewStatisticsChannelAllApi } from '../../auto_apis/신규통계채널관리';

/**
 * 전체 채널 및 플랫폼 통합 조회
 * GET /api/newStatistics/channel/all
 * Hook: useGetNewStatisticsChannelAll
 */
export const useGetNewStatisticsChannelAll = (
  data?: GetNewStatisticsChannelAllApiForm,
) => {
  return useQuery({
    queryKey: ['getNewStatisticsChannelAll', data],
    queryFn: () => getNewStatisticsChannelAllApi(data),
    enabled: true,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
