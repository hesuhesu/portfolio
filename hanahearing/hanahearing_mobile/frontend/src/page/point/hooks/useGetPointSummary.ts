import { useQuery } from '@tanstack/react-query';
import { getPointSummaryApi } from '@/api/point';

/** 포인트 허브 요약 — 누적 회차·마일스톤 */
export function useGetPointSummary(activeCode: string | null) {
  return useQuery({
    queryKey: ['pointSummary', activeCode],
    queryFn: () => getPointSummaryApi(),
    enabled: !!activeCode,
  });
}
