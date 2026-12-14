import { useQuery } from '@tanstack/react-query';
import { getDashboardPurchaseApi } from '../../apis/대시보드';
import { GetDashboardPurchaseApiForm } from '../../interfaces/대시보드';

export const useGetDashboardPurchase = (data?: GetDashboardPurchaseApiForm) => {
  return useQuery({
    queryKey: ['getDashboardPurchase', data],
    queryFn: () => getDashboardPurchaseApi(data),
    enabled: true,
    select: (data) => data?.data?.result ?? [],
  });
};
