import { useQuery } from '@tanstack/react-query';
import { getDashboardBalanceApi } from '../../apis/대시보드';
import { GetDashboardBalanceApiForm } from '../../interfaces/대시보드';

export const useGetDashboardBalance = (data?: GetDashboardBalanceApiForm) => {
  return useQuery({
    queryKey: ['getDashboardBalance', data],
    queryFn: () => getDashboardBalanceApi(data),
    enabled: true,
    select: (data) => data?.data?.result ?? [],
  });
};
