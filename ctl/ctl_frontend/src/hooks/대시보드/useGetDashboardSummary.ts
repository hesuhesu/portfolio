import { useQuery } from '@tanstack/react-query';
import { GetDashboardSummaryApiForm } from '../../interfaces/대시보드';
import { getDashboardSummaryApi } from '../../apis/대시보드';

/**
 * 대시보드 요약 통계 조회
 * GET /api/dashboard/summary
 * Hook: useGetDashboardSummary
 */
export const useGetDashboardSummary = (data?: GetDashboardSummaryApiForm) => {
  return useQuery({
    queryKey: ['getDashboardSummary', data],
    queryFn: () => getDashboardSummaryApi(data),
    enabled: true,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
