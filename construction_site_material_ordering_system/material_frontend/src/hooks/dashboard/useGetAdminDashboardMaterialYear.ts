import { useQuery } from '@tanstack/react-query';
import { getAdminDashboardMaterialYearApi } from '../../api/dashboard';

export const useGetAdminDashboardMaterialYear = (
  year: number,
  options?: { enabled?: boolean },
) => {
  const extra = options?.enabled !== false;
  return useQuery({
    queryKey: ['getAdminDashboardMaterialYear', year],
    queryFn: () => getAdminDashboardMaterialYearApi(year),
    enabled: !!year && extra,
    select: (data) => data?.data?.result ?? [],
    meta: { showSpinner: false },
  });
};
