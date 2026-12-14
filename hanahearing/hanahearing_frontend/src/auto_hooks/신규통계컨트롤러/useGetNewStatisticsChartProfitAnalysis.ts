import { useQuery } from '@tanstack/react-query';
import { GetNewStatisticsChartProfitAnalysisApiForm } from '../../auto_interfaces/신규통계컨트롤러';
import { getNewStatisticsChartProfitAnalysisApi } from '../../auto_apis/신규통계컨트롤러';

/**
 * 손익분석 차트
 * GET /api/newStatistics/chart/profit-analysis
 * Hook: useGetNewStatisticsChartProfitAnalysis
 */
export const useGetNewStatisticsChartProfitAnalysis = (
  data?: GetNewStatisticsChartProfitAnalysisApiForm,
) => {
  return useQuery({
    queryKey: ['getNewStatisticsChartProfitAnalysis', data],
    queryFn: () => getNewStatisticsChartProfitAnalysisApi(data),
    enabled:
      !!data?.division &&
      !!data?.periodType &&
      !!data?.startAt &&
      !!data?.endAt,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
