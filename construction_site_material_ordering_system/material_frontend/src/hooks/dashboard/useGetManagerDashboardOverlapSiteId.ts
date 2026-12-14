import { useQuery } from '@tanstack/react-query';
import { getManagerDashboardOverlapSiteIdApi } from '../../api/dashboard';

export const useGetManagerDashboardOverlapSiteId = (siteId: number | null) => {
  return useQuery({
    queryKey: ['getManagerDashboardOverlapSiteId', siteId],
    queryFn: () => getManagerDashboardOverlapSiteIdApi(siteId),
    enabled: !!siteId,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
