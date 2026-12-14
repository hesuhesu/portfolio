import { useQuery } from '@tanstack/react-query';
import { GetNewStatisticsChartHqRevenueApiForm } from '../../auto_interfaces/신규통계컨트롤러';
import { getNewStatisticsChartHqRevenueApi } from '../../auto_apis/신규통계컨트롤러';

/**
 * 가맹점별 본사 수익 차트
 * GET /api/newStatistics/chart/hq-revenue
 * Hook: useGetNewStatisticsChartHqRevenue
 */
export const useGetNewStatisticsChartHqRevenue = (
  data?: GetNewStatisticsChartHqRevenueApiForm,
) => {
  return useQuery({
    queryKey: ['getNewStatisticsChartHqRevenue', data],
    queryFn: () => getNewStatisticsChartHqRevenueApi(data),
    enabled: !!data?.startAt && !!data?.endAt,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
