import { useQuery } from '@tanstack/react-query';
import { getDashboardOrderApi } from '../../apis/대시보드';
import { GetDashboardOrderApiForm } from '../../interfaces/대시보드';

export const useGetDashboardOrder = (data?: GetDashboardOrderApiForm) => {
  return useQuery({
    queryKey: ['getDashboardOrder', data],
    queryFn: () => getDashboardOrderApi(data),
    enabled: true,
    select: (data) => data?.data?.result ?? [],
  });
};
