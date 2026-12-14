import { useQuery } from '@tanstack/react-query';
import { GetRulesDangerDegreesApiForm } from '../../interfaces/공통룰관리';
import { getRulesDangerDegreesApi } from '../../apis/공통룰관리';

/**
 * 공통 위험도 등급 조회
 * GET /api/rules/danger-degrees
 * Hook: useGetRulesDangerDegrees
 */
// @preserve-start
export const useGetRulesDangerDegrees = (
  data?: GetRulesDangerDegreesApiForm,
) => {
  return useQuery({
    queryKey: ['getRulesDangerDegrees', data],
    queryFn: () => getRulesDangerDegreesApi(data),
    enabled: true,
    select: (res) => res?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
// @preserve-end
