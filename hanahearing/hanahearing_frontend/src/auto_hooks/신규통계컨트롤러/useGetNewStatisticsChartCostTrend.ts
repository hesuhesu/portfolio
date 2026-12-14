import { useQuery } from '@tanstack/react-query';
import { GetNewStatisticsChartCostTrendApiForm } from '../../auto_interfaces/신규통계컨트롤러';
import { getNewStatisticsChartCostTrendApi } from '../../auto_apis/신규통계컨트롤러';

/**
 * 월별 비용 항목별 추이 차트
 * GET /api/newStatistics/chart/cost-trend
 * Hook: useGetNewStatisticsChartCostTrend
 */
export const useGetNewStatisticsChartCostTrend = (
  data?: GetNewStatisticsChartCostTrendApiForm,
) => {
  return useQuery({
    queryKey: ['getNewStatisticsChartCostTrend', data],
    queryFn: () => getNewStatisticsChartCostTrendApi(data),
    enabled: !!data?.startAt && !!data?.endAt,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
