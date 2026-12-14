import { useQuery } from '@tanstack/react-query';
import { getMyHearingClaimApi } from '@/api/myhearing';

/** 급여 현황 — 요약·타임라인·체크리스트 */
export function useGetMyHearingClaim(
  activeCode: string | null,
  saleId?: number | null,
) {
  return useQuery({
    queryKey: ['myHearingClaim', activeCode, saleId ?? null],
    queryFn: () => getMyHearingClaimApi(saleId ?? undefined),
    enabled: !!activeCode,
  });
}
