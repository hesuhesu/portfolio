import { useQuery } from '@tanstack/react-query';
import { getAdminDashboardUsageApi } from '../../api/dashboard';

export const useGetAdminDashboardUsage = () => {
  return useQuery({
    queryKey: ['getAdminDashboardUsage'],
    queryFn: () => getAdminDashboardUsageApi(),
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
