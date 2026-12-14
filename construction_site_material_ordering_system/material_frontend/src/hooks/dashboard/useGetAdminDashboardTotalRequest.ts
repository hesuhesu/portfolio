import { useQuery } from '@tanstack/react-query';
import { getAdminDashboardTotalRequestApi } from '../../api/dashboard';

export const useGetAdminDashboardTotalRequest = () => {
  return useQuery({
    queryKey: ['getAdminDashboardTotalRequest'],
    queryFn: () => getAdminDashboardTotalRequestApi(),
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
