import { useQuery } from '@tanstack/react-query';
import { GetNewStatisticsApiForm } from '../../auto_interfaces/신규통계컨트롤러';
import { getNewStatisticsApi } from '../../auto_apis/신규통계컨트롤러';

/**
 * 신규 통계 정보 목록 검색
 * GET /api/newStatistics
 * Hook: useGetNewStatistics
 */
export const useGetNewStatistics = (data?: GetNewStatisticsApiForm) => {
  return useQuery({
    queryKey: ['getNewStatistics', data],
    queryFn: () => getNewStatisticsApi(data),
    // enabled: !!data?.,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
