import { useQuery } from '@tanstack/react-query';
import { GetNewStatisticsChartProfitLossSummaryApiForm } from '../../auto_interfaces/신규통계컨트롤러';
import { getNewStatisticsChartProfitLossSummaryApi } from '../../auto_apis/신규통계컨트롤러';

/**
 * 손익분석 요약
 * GET /api/newStatistics/chart/profit-loss/summary
 * Hook: useGetNewStatisticsChartProfitLossSummary
 */
export const useGetNewStatisticsChartProfitLossSummary = (
  data?: GetNewStatisticsChartProfitLossSummaryApiForm,
) => {
  return useQuery({
    queryKey: ['getNewStatisticsChartProfitLossSummary', data],
    queryFn: () => getNewStatisticsChartProfitLossSummaryApi(data),
    enabled: !!data?.startAt && !!data?.endAt,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
