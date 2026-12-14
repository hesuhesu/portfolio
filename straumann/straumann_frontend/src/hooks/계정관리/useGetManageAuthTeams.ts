import { useQuery } from '@tanstack/react-query';
import { getManageAuthTeamsApi } from '../../apis/계정관리';
import { GetManageAuthTeamsForm } from '../../interfaces/계정관리';

export const useGetManageAuthTeams = (enabled: boolean = true) => {
  return useQuery({
    queryKey: ['getManageAuthTeams'],
    queryFn: () => getManageAuthTeamsApi(),
    enabled,
    select: (data) =>
      (data?.data?.result ?? []) as GetManageAuthTeamsForm[],
  });
};
