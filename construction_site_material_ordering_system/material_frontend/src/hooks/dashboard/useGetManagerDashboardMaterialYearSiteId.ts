import { useQuery } from '@tanstack/react-query';
import { getManagerDashboardMaterialYearSiteIdApi } from '../../api/dashboard';

export const useGetManagerDashboardMaterialYearSiteId = ({
  year,
  siteId,
  enabled: queryEnabled = true,
}: {
  year: string;
  siteId: number | null;
  /** false면 쿼리 비활성(체험 대시보드 더미 차트 등) */
  enabled?: boolean;
}) => {
  return useQuery({
    queryKey: ['getManagerDashboardMaterialYearSiteId', year, siteId],
    queryFn: () =>
      getManagerDashboardMaterialYearSiteIdApi({ year: year, siteId: siteId }),
    enabled: !!siteId && queryEnabled,
    select: (data) => data?.data?.result ?? [],
    meta: { showSpinner: false },
  });
};
