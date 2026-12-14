import { useQuery } from '@tanstack/react-query';
import { getTermsApi } from '@/api/terms';

/** 약관 목록 조회 — 동의 화면 본문(공용 terms 테이블) */
export function useGetTerms(enabled = true) {
  return useQuery({
    queryKey: ['terms'],
    queryFn: async () => {
      const res = await getTermsApi();
      if (res?.code === '0000' && res.result) {
        return res.result;
      }
      throw new Error(res?.message ?? '약관 조회에 실패했습니다.');
    },
    enabled,
    staleTime: 5 * 60 * 1000,
  });
}
