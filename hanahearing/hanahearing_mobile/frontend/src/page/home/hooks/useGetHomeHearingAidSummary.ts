import { useQuery } from '@tanstack/react-query';
import { getHomeHearingAidSummaryApi } from '@/api/home';

/** 홈 보청기 아코디언 — 계정 전환 시 JWT 기준 재조회 */
export function useGetHomeHearingAidSummary(activeCode: string | null) {
  return useQuery({
    queryKey: ['homeHearingAidSummary', activeCode],
    queryFn: getHomeHearingAidSummaryApi,
    enabled: !!activeCode,
  });
}
