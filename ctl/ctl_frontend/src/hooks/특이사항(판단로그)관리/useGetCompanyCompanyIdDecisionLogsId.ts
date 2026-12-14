import { useQuery } from '@tanstack/react-query';
import { GetCompanyCompanyIdDecisionLogsIdApiForm } from '../../interfaces/특이사항(판단로그)관리';
import { getCompanyCompanyIdDecisionLogsIdApi } from '../../apis/특이사항(판단로그)관리';

/**
 * 판단로그 상세 조회
 * GET /api/company/{companyId}/decision-logs/{id}
 * Hook: useGetCompanyCompanyIdDecisionLogsId
 */
export const useGetCompanyCompanyIdDecisionLogsId = (
  data?: GetCompanyCompanyIdDecisionLogsIdApiForm,
) => {
  return useQuery({
    queryKey: ['getCompanyCompanyIdDecisionLogsId', data],
    queryFn: () => getCompanyCompanyIdDecisionLogsIdApi(data),
    enabled: !!data && !!data?.companyId && !!data?.id,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
