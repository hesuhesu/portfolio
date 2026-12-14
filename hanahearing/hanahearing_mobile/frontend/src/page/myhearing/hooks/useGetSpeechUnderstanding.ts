import { useQuery } from '@tanstack/react-query';
import { getSpeechUnderstandingApi } from '@/api/myhearing';

/** 청취기록 기반 말소리 이해 능력 — 착용·소음·들림 응답 집계 */
export function useGetSpeechUnderstanding(activeCode: string | null) {
  return useQuery({
    queryKey: ['speechUnderstanding', activeCode],
    queryFn: getSpeechUnderstandingApi,
    enabled: !!activeCode,
  });
}
