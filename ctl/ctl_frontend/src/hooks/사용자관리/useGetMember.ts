import { useQuery } from '@tanstack/react-query';
import { GetMemberApiForm, GetMemberForm } from '../../interfaces/사용자관리';
import { getMemberApi } from '../../apis/사용자관리';

/**
 * 사용자 목록 조회
 * GET /api/member
 * Hook: useGetMember
 */
// @preserve-start
const emptyMemberList: GetMemberForm = {
  contents: [],
  totalCount: 0,
  page: 1,
  size: 10,
  totalPage: 0,
  last: true,
};

export const useGetMember = (data?: GetMemberApiForm) => {
  return useQuery({
    queryKey: ['getMember', data],
    queryFn: () => getMemberApi(data),
    enabled: !!data,
    select: (res) => res?.data?.result ?? emptyMemberList,
    // meta: { showSpinner: false },
  });
};
// @preserve-end
