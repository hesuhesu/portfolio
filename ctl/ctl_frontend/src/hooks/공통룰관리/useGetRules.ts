import { useQuery } from '@tanstack/react-query';
import { GetRulesApiForm, GetRulesForm } from '../../interfaces/공통룰관리';
import { getRulesApi } from '../../apis/공통룰관리';

const emptyRulesList: GetRulesForm = {
  contents: [],
  totalCount: 0,
  page: 1,
  size: 10,
  totalPage: 0,
  last: true,
};

/**
 * 공통룰 목록 조회
 * GET /api/rules
 * Hook: useGetRules
 */
// @preserve-start
export const useGetRules = (data?: GetRulesApiForm) => {
  return useQuery({
    queryKey: ['getRules', data],
    queryFn: () => getRulesApi(data),
    enabled: !!data,
    select: (res) => res?.data?.result ?? emptyRulesList,
    // meta: { showSpinner: false },
  });
};
// @preserve-end
