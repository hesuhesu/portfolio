import { useQuery } from '@tanstack/react-query';
import { getTeamIdApi } from '../../api/team';

export const useGetTeamId = (id: number) => {
  return useQuery({
    queryKey: ['getTeamId', id],
    queryFn: () => getTeamIdApi(id),
    enabled: !!id,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
