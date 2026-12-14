import { useQuery } from '@tanstack/react-query';
import { GetCompanyCompanyIdDecisionLogsApiForm } from '../../interfaces/판단로그관리';
import { getCompanyCompanyIdDecisionLogsApi } from '../../apis/판단로그관리';

/**
 * 판단로그 목록 조회
 * GET /api/company/{companyId}/decision-logs
 * Hook: useGetCompanyCompanyIdDecisionLogs
 */
export const useGetCompanyCompanyIdDecisionLogs = (
  data?: GetCompanyCompanyIdDecisionLogsApiForm,
) => {
  return useQuery({
    queryKey: ['getCompanyCompanyIdDecisionLogs', data],
    queryFn: () => getCompanyCompanyIdDecisionLogsApi(data),
    enabled: !!data && !!data?.companyId,
    select: (res) => res?.data?.result ?? [],
  });
};
