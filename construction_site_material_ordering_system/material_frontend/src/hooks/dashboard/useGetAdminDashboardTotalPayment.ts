import { useQuery } from '@tanstack/react-query';
import { getAdminDashboardTotalPaymentApi } from '../../api/dashboard';

export const useGetAdminDashboardTotalPayment = () => {
  return useQuery({
    queryKey: ['getAdminDashboardTotalPayment'],
    queryFn: () => getAdminDashboardTotalPaymentApi(),
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
