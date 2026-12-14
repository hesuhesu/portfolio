import { useQuery } from '@tanstack/react-query';
import { getManagerDashboardMaterialOverPaymentCategorySiteIdApi } from '../../api/dashboard';

export const useGetManagerDashboardMaterialOverPaymentCategorySiteId = (
  siteId: number | null,
) => {
  return useQuery({
    queryKey: ['getManagerDashboardMaterialOverPaymentCategorySiteId', siteId],
    queryFn: () =>
      getManagerDashboardMaterialOverPaymentCategorySiteIdApi(siteId),
    enabled: !!siteId,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
