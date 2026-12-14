import { useQuery } from '@tanstack/react-query';
import { getEmaRoundDetailApi } from '@/api/ema';

/** EMA 회차 상세(질문·응답·수신/시작/완료) 조회 — 딥링크 진입 */
export function useGetEmaRoundDetail(emaRoundId: number | null) {
  return useQuery({
    queryKey: ['emaRoundDetail', emaRoundId],
    queryFn: () => getEmaRoundDetailApi(emaRoundId!),
    enabled: emaRoundId != null && emaRoundId > 0,
    staleTime: 1000 * 60,
  });
}
