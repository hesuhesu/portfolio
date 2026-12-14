import { useQuery } from '@tanstack/react-query';
import { getManagerDashboardMaterialOverPaymentSiteIdApi } from '../../api/dashboard';

export const useGetManagerDashboardMaterialOverPaymentSiteId = (
  siteId: number | null,
) => {
  return useQuery({
    queryKey: ['getManagerDashboardMaterialOverPaymentSiteId', siteId],
    queryFn: () => getManagerDashboardMaterialOverPaymentSiteIdApi(siteId),
    enabled: !!siteId,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
