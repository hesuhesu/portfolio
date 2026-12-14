import { useQuery } from '@tanstack/react-query';
import { getManagerDashboardMaterialDataTotalPriceSiteIdApi } from '../../api/dashboard';

export const useGetManagerDashboardMaterialDataTotalPriceSiteId = (
  siteId: number | null,
) => {
  return useQuery({
    queryKey: ['getManagerDashboardMaterialDataTotalPriceSiteId', siteId],
    queryFn: () => getManagerDashboardMaterialDataTotalPriceSiteIdApi(siteId),
    enabled: !!siteId,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
