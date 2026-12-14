import { useQuery } from '@tanstack/react-query';
import { getHomeSummaryApi } from '@/api/home';

/** 홈 요약 — 계정 전환 시 JWT 기준 재조회 */
export function useGetHomeSummary(activeCode: string | null) {
  return useQuery({
    queryKey: ['homeSummary', activeCode],
    queryFn: getHomeSummaryApi,
    enabled: !!activeCode,
  });
}
