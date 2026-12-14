import { useQuery } from '@tanstack/react-query';
import { GetMemberPositionsApiForm } from '../../interfaces/사용자관리';
import { getMemberPositionsApi } from '../../apis/사용자관리';

/**
 * 직책 조회
 * GET /api/member/positions
 * Hook: useGetMemberPositions
 */
// @preserve-start
export const useGetMemberPositions = (
  data?: GetMemberPositionsApiForm,
  enabled: boolean = true,
) => {
  return useQuery({
    queryKey: ['getMemberPositions', data],
    queryFn: () => getMemberPositionsApi(data),
    enabled: enabled,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
// @preserve-end
