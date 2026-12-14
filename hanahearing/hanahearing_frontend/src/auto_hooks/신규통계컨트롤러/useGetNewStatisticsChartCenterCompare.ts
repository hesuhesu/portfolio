import { useQuery } from '@tanstack/react-query';
import { GetNewStatisticsChartCenterCompareApiForm } from '../../auto_interfaces/신규통계컨트롤러';
import { getNewStatisticsChartCenterCompareApi } from '../../auto_apis/신규통계컨트롤러';

/**
 * 센터별 비용 구조 비교 차트
 * GET /api/newStatistics/chart/center-compare
 * Hook: useGetNewStatisticsChartCenterCompare
 */
export const useGetNewStatisticsChartCenterCompare = (
  data?: GetNewStatisticsChartCenterCompareApiForm,
) => {
  return useQuery({
    queryKey: ['getNewStatisticsChartCenterCompare', data],
    queryFn: () => getNewStatisticsChartCenterCompareApi(data),
    enabled: !!data?.startAt && !!data?.endAt,
    select: (data) => {
      const result = data?.data?.result;
      if (Array.isArray(result)) {
        return { list: result, total: result.length };
      }
      return {
        list: result?.list ?? [],
        total: result?.total ?? 0,
      };
    },
    // meta: { showSpinner: false },
  });
};
