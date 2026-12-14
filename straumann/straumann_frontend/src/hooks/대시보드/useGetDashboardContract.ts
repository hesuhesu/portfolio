import { useQuery } from '@tanstack/react-query';
import { getDashboardContractApi } from '../../apis/대시보드';
import { GetDashboardContractApiForm } from '../../interfaces/대시보드';

export const useGetDashboardContract = (data?: GetDashboardContractApiForm) => {
  return useQuery({
    queryKey: ['getDashboardContract', data],
    queryFn: () => getDashboardContractApi(data),
    enabled: true,
    select: (data) => data?.data?.result ?? [],
  });
};
