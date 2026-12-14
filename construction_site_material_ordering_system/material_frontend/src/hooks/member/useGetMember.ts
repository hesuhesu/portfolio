import { useQuery } from '@tanstack/react-query';
import { getMemberApi } from '../../api/member';
import { GetMemberApiForm } from '../../interface/member';

export const useGetMember = (data: GetMemberApiForm) => {
  return useQuery({
    queryKey: ['getMember', data],
    queryFn: () => getMemberApi(data),
    enabled: !!data.siteId,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
