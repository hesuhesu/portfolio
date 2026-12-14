import { useQuery } from '@tanstack/react-query';
import { getManagerDashboardTotalPaymentSiteIdApi } from '../../api/dashboard';

export const useGetManagerDashboardTotalPaymentSiteId = (
  siteId: number | null,
) => {
  return useQuery({
    queryKey: ['getManagerDashboardTotalPaymentSiteId', siteId],
    queryFn: () => getManagerDashboardTotalPaymentSiteIdApi(siteId),
    enabled: !!siteId,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
