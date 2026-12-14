import { useQuery } from '@tanstack/react-query';
import { getAdminDashboardMemberYearApi } from '../../api/dashboard';

export const useGetAdminDashboardMemberYear = (
  year: number,
  options?: { enabled?: boolean },
) => {
  const extra = options?.enabled !== false;
  return useQuery({
    queryKey: ['getAdminDashboardMemberYear', year],
    queryFn: () => getAdminDashboardMemberYearApi(year),
    enabled: !!year && extra,
    select: (data) => data?.data?.result ?? [],
    meta: { showSpinner: false },
  });
};
