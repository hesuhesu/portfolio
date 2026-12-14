import { useQuery } from '@tanstack/react-query';
import { GetCompanyCompanyIdRulesDangerDegreesApiForm } from '../../interfaces/룰관리';
import { getCompanyCompanyIdRulesDangerDegreesApi } from '../../apis/룰관리';

/**
 * 업체 위험도 등급 조회
 * GET /api/company/{companyId}/rules/danger-degrees
 * Hook: useGetCompanyCompanyIdRulesDangerDegrees
 */
export const useGetCompanyCompanyIdRulesDangerDegrees = (
  data?: GetCompanyCompanyIdRulesDangerDegreesApiForm,
) => {
  return useQuery({
    queryKey: ['getCompanyCompanyIdRulesDangerDegrees', data],
    queryFn: () => getCompanyCompanyIdRulesDangerDegreesApi(data),
    enabled: !!data && !!data?.companyId,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
