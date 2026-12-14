import { useQuery } from '@tanstack/react-query';
import { getDashboardTransactionApi } from '../../apis/대시보드';
import { GetDashboardTransactionApiForm } from '../../interfaces/대시보드';

export const useGetDashboardTransaction = (
  data?: GetDashboardTransactionApiForm,
) => {
  return useQuery({
    queryKey: ['getDashboardTransaction', data],
    queryFn: () => getDashboardTransactionApi(data),
    enabled: true,
    select: (data) => data?.data?.result ?? [],
  });
};
