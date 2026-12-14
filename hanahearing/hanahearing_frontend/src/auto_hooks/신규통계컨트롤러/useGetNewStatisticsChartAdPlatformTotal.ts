import { useQuery } from '@tanstack/react-query';
import { GetNewStatisticsChartAdPlatformTotalApiForm } from '../../auto_interfaces/신규통계컨트롤러';
import { getNewStatisticsChartAdPlatformTotalApi } from '../../auto_apis/신규통계컨트롤러';

/**
 * 플랫폼별 광고비 총액 차트
 * GET /api/newStatistics/chart/ad-platform-total
 * Hook: useGetNewStatisticsChartAdPlatformTotal
 */
export const useGetNewStatisticsChartAdPlatformTotal = (
  data?: GetNewStatisticsChartAdPlatformTotalApiForm,
) => {
  return useQuery({
    queryKey: ['getNewStatisticsChartAdPlatformTotal', data],
    queryFn: () => getNewStatisticsChartAdPlatformTotalApi(data),
    enabled: !!data?.startAt && !!data?.endAt,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
