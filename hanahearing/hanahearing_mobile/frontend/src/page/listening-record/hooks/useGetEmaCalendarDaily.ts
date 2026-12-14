import { useQuery } from '@tanstack/react-query';
import { getEmaCalendarDailyApi } from '@/api/ema';

/** EMA 일별 기록 현황 — emaDate: yyyy-MM-dd */
export function useGetEmaCalendarDaily(
  activeCode: string | null,
  emaDate: string,
) {
  return useQuery({
    queryKey: ['emaCalendarDaily', activeCode, emaDate],
    queryFn: () => getEmaCalendarDailyApi(emaDate),
    enabled: !!activeCode && !!emaDate,
  });
}
