import { useQuery } from '@tanstack/react-query';
import { getNewStatisticsPlatformApi } from '../../auto_apis/신규통계플랫폼관리';
import { GetNewStatisticsPlatformApiForm } from '../../auto_interfaces/신규통계플랫폼관리';

/**
 * 플랫폼 목록 조회
 * GET /api/newStatistics/platform
 * Hook: useGetNewStatisticsPlatform
 */
export const useGetNewStatisticsPlatform = (
  data?: GetNewStatisticsPlatformApiForm,
) => {
  return useQuery({
    queryKey: ['getNewStatisticsPlatform', data],
    queryFn: () => getNewStatisticsPlatformApi(data),
    enabled: !!data?.channelId,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
