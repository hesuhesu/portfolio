import { useQuery } from '@tanstack/react-query';
import { getCareJourneyApi } from '@/api/mycare';

/** 케어 여정 — 계정 전환 시 JWT 기준 재조회 */
export function useGetCareJourney(activeCode: string | null) {
  return useQuery({
    queryKey: ['careJourney', activeCode],
    queryFn: getCareJourneyApi,
    enabled: !!activeCode,
  });
}
