import { useQuery } from '@tanstack/react-query';
import { GetNewStatisticsChartFranchiseAvgNetProfitApiForm } from '../../auto_interfaces/신규통계컨트롤러';
import { getNewStatisticsChartFranchiseAvgNetProfitApi } from '../../auto_apis/신규통계컨트롤러';

/**
 * 점포별 평균 순이익 비교 차트
 * GET /api/newStatistics/chart/franchise-avg-net-profit
 * Hook: useGetNewStatisticsChartFranchiseAvgNetProfit
 */
export const useGetNewStatisticsChartFranchiseAvgNetProfit = (
  data?: GetNewStatisticsChartFranchiseAvgNetProfitApiForm,
) => {
  return useQuery({
    queryKey: ['getNewStatisticsChartFranchiseAvgNetProfit', data],
    queryFn: () => getNewStatisticsChartFranchiseAvgNetProfitApi(data),
    enabled: !!data?.startAt && !!data?.endAt,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
