import { useQuery } from '@tanstack/react-query';
import {
  GetCompanyCompanyIdRulesApiForm,
  GetCompanyCompanyIdRulesForm,
} from '../../interfaces/룰관리';
import { getCompanyCompanyIdRulesApi } from '../../apis/룰관리';

const emptyRuleList: GetCompanyCompanyIdRulesForm = {
  contents: [],
  totalCount: 0,
  page: 1,
  size: 10,
  totalPage: 0,
  last: true,
};

/**
 * 룰 목록 조회
 * GET /api/company/{companyId}/rules
 * Hook: useGetCompanyCompanyIdRules
 */
// @preserve-start
export const useGetCompanyCompanyIdRules = (
  data?: GetCompanyCompanyIdRulesApiForm,
) => {
  return useQuery({
    queryKey: ['getCompanyCompanyIdRules', data],
    queryFn: () => getCompanyCompanyIdRulesApi(data),
    enabled: !!data && !!data?.companyId,
    select: (res) => res?.data?.result ?? emptyRuleList,
    // meta: { showSpinner: false },
  });
};
// @preserve-end
