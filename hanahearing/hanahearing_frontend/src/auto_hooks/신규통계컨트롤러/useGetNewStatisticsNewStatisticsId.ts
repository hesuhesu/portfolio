import { useQuery } from '@tanstack/react-query';
import { GetNewStatisticsNewStatisticsIdApiForm } from '../../auto_interfaces/신규통계컨트롤러';
import { getNewStatisticsNewStatisticsIdApi } from '../../auto_apis/신규통계컨트롤러';

/**
 * 신규 통계 상세 조회
 * GET /api/newStatistics/{newStatisticsId}
 * Hook: useGetNewStatisticsNewStatisticsId
 */
export const useGetNewStatisticsNewStatisticsId = (
  data?: GetNewStatisticsNewStatisticsIdApiForm,
) => {
  return useQuery({
    queryKey: ['getNewStatisticsNewStatisticsId', data],
    queryFn: () => getNewStatisticsNewStatisticsIdApi(data),
    enabled: !!data?.newStatisticsId,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
