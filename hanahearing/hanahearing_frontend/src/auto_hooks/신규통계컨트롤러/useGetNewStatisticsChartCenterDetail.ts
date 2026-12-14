import { useQuery } from '@tanstack/react-query';
import { GetNewStatisticsChartCenterDetailApiForm } from '../../auto_interfaces/신규통계컨트롤러';
import { getNewStatisticsChartCenterDetailApi } from '../../auto_apis/신규통계컨트롤러';

/**
 * 센터별 비용 구조 상세 차트
 * GET /api/newStatistics/chart/center-detail
 * Hook: useGetNewStatisticsChartCenterDetail
 */
export const useGetNewStatisticsChartCenterDetail = (
  data?: GetNewStatisticsChartCenterDetailApiForm,
) => {
  return useQuery({
    queryKey: ['getNewStatisticsChartCenterDetail', data],
    queryFn: () => getNewStatisticsChartCenterDetailApi(data),
    enabled: !!data?.startAt && !!data?.endAt,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
