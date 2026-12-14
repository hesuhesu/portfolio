import { useQuery } from '@tanstack/react-query';
import { GetSpecialsDecisionLogsIdApiForm } from '../../interfaces/판단로그';
import { getSpecialsDecisionLogsIdApi } from '../../apis/판단로그';

/**
 * 판단로그 상세 조회
 * GET /api/specials/decision-logs/{id}
 * Hook: useGetSpecialsDecisionLogsId
 */
export const useGetSpecialsDecisionLogsId = (
  data?: GetSpecialsDecisionLogsIdApiForm,
) => {
  return useQuery({
    queryKey: ['getSpecialsDecisionLogsId', data],
    queryFn: () => getSpecialsDecisionLogsIdApi(data),
    enabled: !!data && !!data?.id,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
