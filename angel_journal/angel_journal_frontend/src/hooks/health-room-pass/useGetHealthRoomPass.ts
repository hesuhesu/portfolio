import { useQuery } from '@tanstack/react-query';
import { getHealthRoomPassOidApi } from '../../api/health-room-pass';

export const useGetHealthRoomPassOid = (diaryLogOid: number | null) => {
  return useQuery({
    queryKey: ['getHealthRoomPassOid', diaryLogOid],
    queryFn: () => getHealthRoomPassOidApi(diaryLogOid),
    enabled: !!diaryLogOid,
    select: (data) => data?.data?.result ?? [],
  });
};
