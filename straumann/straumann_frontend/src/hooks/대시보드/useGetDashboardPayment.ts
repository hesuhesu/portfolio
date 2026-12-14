import { useQuery } from '@tanstack/react-query';
import { getDashboardPaymentApi } from '../../apis/대시보드';
import { GetDashboardPaymentApiForm } from '../../interfaces/대시보드';

export const useGetDashboardPayment = (data?: GetDashboardPaymentApiForm) => {
  return useQuery({
    queryKey: ['getDashboardPayment', data],
    queryFn: () => getDashboardPaymentApi(data),
    enabled: true,
    select: (data) => data?.data?.result ?? [],
  });
};
