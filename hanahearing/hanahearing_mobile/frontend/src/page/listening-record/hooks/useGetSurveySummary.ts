import { useQuery } from '@tanstack/react-query';
import { format } from 'date-fns';
import { getSurveySummaryApi } from '@/api/ema';

/** EMA 기록 요약(자유기술 포함) 조회 */
export function useGetSurveySummary(params: {
  dailySequence?: number | null;
  emaDate?: string | null;
  enabled?: boolean;
}) {
  const emaDate = params.emaDate ?? format(new Date(), 'yyyy-MM-dd');

  return useQuery({
    queryKey: ['emaSurveySummary', params.dailySequence, emaDate],
    queryFn: () =>
      getSurveySummaryApi({
        dailySequence: params.dailySequence!,
        emaDate,
      }),
    enabled:
      (params.enabled ?? true) &&
      params.dailySequence != null &&
      params.dailySequence > 0,
    staleTime: 1000 * 60,
  });
}
