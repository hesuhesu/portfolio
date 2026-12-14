import { useQuery } from '@tanstack/react-query';
import { getManagerDashboardMaterialRequestOverviewSiteIdApi } from '../../api/dashboard';

export const useGetManagerDashboardMaterialRequestOverviewSiteId = (
  siteId: number | null,
) => {
  return useQuery({
    queryKey: ['getManagerDashboardMaterialRequestOverviewSiteId', siteId],
    queryFn: () => getManagerDashboardMaterialRequestOverviewSiteIdApi(siteId),
    enabled: !!siteId,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
