import { useQuery } from '@tanstack/react-query';
import { getMyCareDocumentsApi } from '@/api/mycare';

/** 문서함 — 계정 전환 시 JWT 기준 재조회 */
export function useGetMyCareDocuments(activeCode: string | null) {
  return useQuery({
    queryKey: ['myCareDocuments', activeCode],
    queryFn: getMyCareDocumentsApi,
    enabled: !!activeCode,
  });
}
