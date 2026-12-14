import { useQuery } from '@tanstack/react-query';
import { getManagerDashboardTotalRequestSiteIdApi } from '../../api/dashboard';

export const useGetManagerDashboardTotalRequestSiteId = (
  siteId: number | null,
) => {
  return useQuery({
    queryKey: ['getManagerDashboardTotalRequestSiteId', siteId],
    queryFn: () => getManagerDashboardTotalRequestSiteIdApi(siteId),
    enabled: !!siteId,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
