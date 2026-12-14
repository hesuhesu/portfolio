import { useQuery } from '@tanstack/react-query';
import { GetNewStatisticsHqProfitApiForm } from '../../auto_interfaces/신규통계컨트롤러';
import { getNewStatisticsHqProfitApi } from '../../auto_apis/신규통계컨트롤러';

/**
 * 가맹점별 본사 영업이익 목록
 * GET /api/newStatistics/hq-profit
 * Hook: useGetNewStatisticsHqProfit
 */
export const useGetNewStatisticsHqProfit = (
  data?: GetNewStatisticsHqProfitApiForm,
) => {
  return useQuery({
    queryKey: ['getNewStatisticsHqProfit', data],
    queryFn: () => getNewStatisticsHqProfitApi(data),
    enabled: !!data?.startAt && !!data?.endAt,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
