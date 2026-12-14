import { useQuery } from '@tanstack/react-query';
import { GetNewStatisticsHqMonitoringApiForm } from '../../auto_interfaces/신규통계컨트롤러';
import { getNewStatisticsHqMonitoringApi } from '../../auto_apis/신규통계컨트롤러';

/**
 * 가맹점별 본사 납품 모니터링
 * GET /api/newStatistics/hq-monitoring
 * Hook: useGetNewStatisticsHqMonitoring
 */
export const useGetNewStatisticsHqMonitoring = (
  data?: GetNewStatisticsHqMonitoringApiForm,
) => {
  return useQuery({
    queryKey: ['getNewStatisticsHqMonitoring', data],
    queryFn: () => getNewStatisticsHqMonitoringApi(data),
    enabled: !!data?.startAt && !!data?.endAt,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
