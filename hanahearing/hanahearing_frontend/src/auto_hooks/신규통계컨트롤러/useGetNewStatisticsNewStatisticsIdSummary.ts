import { useQuery } from '@tanstack/react-query';
import { GetNewStatisticsNewStatisticsIdSummaryApiForm } from '../../auto_interfaces/신규통계컨트롤러';
import { getNewStatisticsNewStatisticsIdSummaryApi } from '../../auto_apis/신규통계컨트롤러';

/**
 * 신규 통계 비용 요약 조회
 * GET /api/newStatistics/{newStatisticsId}/summary
 * Hook: useGetNewStatisticsNewStatisticsIdSummary
 */
export const useGetNewStatisticsNewStatisticsIdSummary = (
  data?: GetNewStatisticsNewStatisticsIdSummaryApiForm,
) => {
  return useQuery({
    queryKey: ['getNewStatisticsNewStatisticsIdSummary', data],
    queryFn: () => getNewStatisticsNewStatisticsIdSummaryApi(data),
    enabled: !!data?.newStatisticsId,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
