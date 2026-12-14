// hooks/site/useGetSiteInfinite.ts
import { useQuery } from '@tanstack/react-query';
import { getTeamApi } from '../../api/team';
import { GetTeamApiForm } from '../../interface/team';

export const useGetTeam = (data: GetTeamApiForm) => {
  return useQuery({
    queryKey: ['getTeam', data],
    queryFn: () => getTeamApi(data),
    enabled: !!data,
    select: (data) => data?.data?.result ?? [],
    meta: {
      showSpinner: false,
    },
  });
};
