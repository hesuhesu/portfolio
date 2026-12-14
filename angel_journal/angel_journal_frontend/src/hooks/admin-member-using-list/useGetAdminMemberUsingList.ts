import { useQuery } from '@tanstack/react-query';
import { getAdminMemberUsingListApi } from '../../api/admin-member-using-list';

export const useGetAdminMemberUsingList = (schoolOid: string) => {
  return useQuery({
    queryKey: ['getAdminMemberUsingList', schoolOid],
    queryFn: () => getAdminMemberUsingListApi(schoolOid),
    enabled: !!schoolOid,
    select: (data) => data?.data?.result ?? [],
  });
};
