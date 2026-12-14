import { useQuery } from '@tanstack/react-query';
import { getHealthRoomPassOidApi } from '../../api/health-room-pass';

export const useGetHealthRoomPassOid = (oid: number | null) => {
  return useQuery({
    queryKey: ['getHealthRoomPassOid', oid],
    queryFn: () => getHealthRoomPassOidApi(oid),
    enabled: !!oid,
    select: (data) => data?.data?.result ?? [],
  });
};
