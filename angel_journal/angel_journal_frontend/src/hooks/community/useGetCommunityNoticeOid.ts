import { useQuery } from '@tanstack/react-query';
import {
  getCommunityNoticeOidApi,
  getCommunityQnaOidApi,
} from '../../api/community';

export const useGetCommunityNoticeOid = (oid: number | null) => {
  return useQuery({
    queryKey: ['getCommunityNoticeOid', oid],
    queryFn: () => getCommunityNoticeOidApi(oid),
    enabled: !!oid,
    select: (data) => data?.data?.result ?? [],
  });
};
