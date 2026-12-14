import { useQuery } from '@tanstack/react-query';
import { getMonthlyReportApi } from '@/api/myhearing';

/** 청취기록 월간 리포트 — yearMonth: yyyy-MM */
export function useGetMonthlyReport(
  activeCode: string | null,
  yearMonth: string,
  enabled = true,
) {
  return useQuery({
    queryKey: ['monthlyReport', activeCode, yearMonth],
    queryFn: () => getMonthlyReportApi(yearMonth),
    enabled: !!activeCode && !!yearMonth && enabled,
    staleTime: 0,
    refetchOnMount: 'always',
  });
}
