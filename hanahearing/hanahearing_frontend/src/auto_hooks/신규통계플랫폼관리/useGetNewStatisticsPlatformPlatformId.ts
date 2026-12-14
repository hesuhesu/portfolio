import { useQuery } from '@tanstack/react-query';
import { getNewStatisticsPlatformPlatformIdApi } from '../../auto_apis/신규통계플랫폼관리';
import { GetNewStatisticsPlatformPlatformIdApiForm } from '../../auto_interfaces/신규통계플랫폼관리';

/**
 * 플랫폼 상세 조회
 * GET /api/newStatistics/platform/{platformId}
 * Hook: useGetNewStatisticsPlatformPlatformId
 */
export const useGetNewStatisticsPlatformPlatformId = (
  data?: GetNewStatisticsPlatformPlatformIdApiForm,
) => {
  return useQuery({
    queryKey: ['getNewStatisticsPlatformPlatformId', data],
    queryFn: () => getNewStatisticsPlatformPlatformIdApi(data),
    enabled: !!data?.platformId,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
