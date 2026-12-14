import { useQuery } from '@tanstack/react-query';
import { getCommunityQnaOidApi } from '../../api/community';

export const useGetCommunityQnaOid = (oid: number | null) => {
  return useQuery({
    queryKey: ['getCommunityQnaOid', oid],
    queryFn: () => getCommunityQnaOidApi(oid),
    enabled: !!oid,
    select: (data) => data?.data?.result ?? [],
  });
};
