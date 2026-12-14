import { useQuery } from '@tanstack/react-query';
import { format } from 'date-fns';
import { getEmaCalendarApi } from '@/api/ema';

/** EMA 월별 캘린더 — yearMonth: yyyy-MM */
export function useGetEmaCalendar(
  activeCode: string | null,
  month: Date,
) {
  const yearMonth = format(month, 'yyyy-MM');

  return useQuery({
    queryKey: ['emaCalendar', activeCode, yearMonth],
    queryFn: () => getEmaCalendarApi(yearMonth),
    enabled: !!activeCode,
  });
}
