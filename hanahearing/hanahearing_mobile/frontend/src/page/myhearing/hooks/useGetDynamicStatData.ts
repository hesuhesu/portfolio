import { useQuery } from '@tanstack/react-query';
import { getDynamicStatDataApi } from '@/api/myhearing';

/** 청취기록 월간 통계 — mo_config_ema_stat 동적 집계 */
export function useGetDynamicStatData(
  activeCode: string | null,
  yearMonth: string,
  enabled = true,
) {
  return useQuery({
    queryKey: ['dynamicStatData', activeCode, yearMonth],
    queryFn: () => getDynamicStatDataApi(yearMonth),
    enabled: !!activeCode && !!yearMonth && enabled,
    staleTime: 0,
    refetchOnMount: 'always',
  });
}
