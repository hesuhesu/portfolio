import { useQuery } from '@tanstack/react-query';
import { getManagerDashboardMemberSiteIdApi } from '../../api/dashboard';

export const useGetManagerDashboardMemberSiteId = (siteId: number | null) => {
  return useQuery({
    queryKey: ['getManagerDashboardMemberSiteId', siteId],
    queryFn: () => getManagerDashboardMemberSiteIdApi(siteId),
    enabled: !!siteId,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
