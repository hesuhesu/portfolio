import { useQuery } from '@tanstack/react-query';
import { getMyPointApi } from '@/api/point';

/** 활성 계정 적립금 조회 — 계정 전환 시 JWT 기준 재조회 */
export function useGetMyPoint(activeCode: string | null) {
  return useQuery({
    queryKey: ['myPoint', activeCode],
    queryFn: async () => {
      const res = await getMyPointApi();
      const balance = Number(res.balance);
      if (!Number.isFinite(balance)) {
        throw new Error('포인트 조회 응답 형식이 올바르지 않습니다.');
      }
      return Math.trunc(balance);
    },
    enabled: !!activeCode,
  });
}
