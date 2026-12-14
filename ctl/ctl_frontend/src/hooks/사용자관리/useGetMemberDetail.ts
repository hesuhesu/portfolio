import { useQuery } from '@tanstack/react-query';
import { GetMemberDetailApiForm } from '../../interfaces/사용자관리';
import { getMemberDetailApi } from '../../apis/사용자관리';

/**
 * 사용자 세부정보 조회
 * GET /api/member/detail
 * Hook: useGetMemberDetail
 */
// @preserve-start
export const useGetMemberDetail = (data?: GetMemberDetailApiForm) => {
  return useQuery({
    queryKey: ['getMemberDetail', data],
    queryFn: () => getMemberDetailApi(data),
    enabled: !!data,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
// @preserve-end
