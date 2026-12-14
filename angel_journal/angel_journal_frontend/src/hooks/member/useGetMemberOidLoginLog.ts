import { useQuery } from '@tanstack/react-query';
import { getMemberOidLoginLogApi } from '../../api/member';
import { GetMemberOidLoginLogApiForm } from '../../interface/member';

export const useGetMemberOidLoginLog = (data: GetMemberOidLoginLogApiForm) => {
  return useQuery({
    queryKey: ['getMemberOidLoginLog', data],
    queryFn: () => getMemberOidLoginLogApi(data),
    enabled: !!data?.oid,
    select: (data) => data?.data?.result ?? [],
  });
};
