import { useQuery } from '@tanstack/react-query';
import { getMemberOidApi } from '../../api/member';

export const useGetMemberOid = (oid: number | null) => {
  return useQuery({
    queryKey: ['getMemberOid', oid],
    queryFn: () => getMemberOidApi(oid),
    enabled: Number.isInteger(oid),
    select: (data) => data?.data?.result ?? [],
  });
};
