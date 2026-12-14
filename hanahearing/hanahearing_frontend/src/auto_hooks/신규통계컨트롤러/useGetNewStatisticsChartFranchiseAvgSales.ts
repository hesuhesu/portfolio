import { useQuery } from '@tanstack/react-query';
import { GetNewStatisticsChartFranchiseAvgSalesApiForm } from '../../auto_interfaces/신규통계컨트롤러';
import { getNewStatisticsChartFranchiseAvgSalesApi } from '../../auto_apis/신규통계컨트롤러';

/**
 * 점포별 평균 매출 비교 차트
 * GET /api/newStatistics/chart/franchise-avg-sales
 * Hook: useGetNewStatisticsChartFranchiseAvgSales
 */
export const useGetNewStatisticsChartFranchiseAvgSales = (
  data?: GetNewStatisticsChartFranchiseAvgSalesApiForm,
) => {
  return useQuery({
    queryKey: ['getNewStatisticsChartFranchiseAvgSales', data],
    queryFn: () => getNewStatisticsChartFranchiseAvgSalesApi(data),
    enabled: !!data?.startDate && !!data?.endDate,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
