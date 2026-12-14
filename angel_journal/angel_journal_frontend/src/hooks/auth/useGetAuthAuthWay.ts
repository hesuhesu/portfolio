import { useQuery } from '@tanstack/react-query';
import { getAuthAuthWay } from '../../api/auth';

export const useGetAuthAuthWay = () => {
  return useQuery({
    queryKey: ['getAuthAuthWay'],
    queryFn: () => getAuthAuthWay(),
    select: (data) => data?.data?.result ?? [],
    gcTime: 0,
    staleTime: 0,
  });
};
