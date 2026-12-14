import { useQuery } from '@tanstack/react-query';
import { GetNewStatisticsChartAdMonthlyTrendApiForm } from '../../auto_interfaces/신규통계컨트롤러';
import { getNewStatisticsChartAdMonthlyTrendApi } from '../../auto_apis/신규통계컨트롤러';

/**
 * 월별 광고비 추이 차트
 * GET /api/newStatistics/chart/ad-monthly-trend
 * Hook: useGetNewStatisticsChartAdMonthlyTrend
 */
export const useGetNewStatisticsChartAdMonthlyTrend = (
  data?: GetNewStatisticsChartAdMonthlyTrendApiForm,
) => {
  return useQuery({
    queryKey: ['getNewStatisticsChartAdMonthlyTrend', data],
    queryFn: () => getNewStatisticsChartAdMonthlyTrendApi(data),
    enabled: !!data?.startAt && !!data?.endAt,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
