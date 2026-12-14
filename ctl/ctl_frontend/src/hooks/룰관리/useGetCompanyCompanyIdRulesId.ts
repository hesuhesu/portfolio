import { useQuery } from '@tanstack/react-query';
import { GetCompanyCompanyIdRulesIdApiForm } from '../../interfaces/룰관리';
import { getCompanyCompanyIdRulesIdApi } from '../../apis/룰관리';

/**
 * 룰 단일 상세 조회
 * GET /api/company/{companyId}/rules/{id}
 * Hook: useGetCompanyCompanyIdRulesId
 */
// @preserve-start
export const useGetCompanyCompanyIdRulesId = (
  data?: GetCompanyCompanyIdRulesIdApiForm,
) => {
  return useQuery({
    queryKey: ['getCompanyCompanyIdRulesId', data],
    queryFn: () => getCompanyCompanyIdRulesIdApi(data),
    enabled: !!data && !!data?.companyId && !!data?.id,
    select: (res) => res?.data?.result,
    // meta: { showSpinner: false },
  });
};
// @preserve-end
