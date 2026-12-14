import { useQuery } from '@tanstack/react-query';
import { getManageAuthTeamsTeamCodeApi } from '../../apis/계정관리';
import { GetManageAuthTeamsForm } from '../../interfaces/계정관리';

export const useGetManageAuthTeamsTeamCode = (
  teamCode: string,
  enabled: boolean = true,
) => {
  return useQuery({
    queryKey: ['getManageAuthTeamsTeamCode', teamCode],
    queryFn: () => getManageAuthTeamsTeamCodeApi(teamCode),
    enabled: enabled && !!teamCode,
    select: (data) => (data?.data?.result ?? null) as GetManageAuthTeamsForm | null,
  });
};
