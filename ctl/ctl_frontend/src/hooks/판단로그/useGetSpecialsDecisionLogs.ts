import { useQuery } from '@tanstack/react-query';
import { GetSpecialsDecisionLogsApiForm } from '../../interfaces/판단로그';
import { getSpecialsDecisionLogsApi } from '../../apis/판단로그';

/**
 * 판단로그 목록 조회
 * GET /api/specials/decision-logs
 * Hook: useGetSpecialsDecisionLogs
 */
export const useGetSpecialsDecisionLogs = (
  data?: GetSpecialsDecisionLogsApiForm,
) => {
  return useQuery({
    queryKey: ['getSpecialsDecisionLogs', data],
    queryFn: () => getSpecialsDecisionLogsApi(data),
    enabled: !!data,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
