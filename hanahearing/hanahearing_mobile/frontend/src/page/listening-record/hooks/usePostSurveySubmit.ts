import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postSurveySubmitApi, type SubmitSurveyPayload } from '@/api/ema';
import { invalidateAfterSurveySubmit } from '../utils/invalidateListeningRecordQueries';

/** EMA 기록 응답 제출 — 성공 시 적립금·캘린더 캐시 갱신 */
export function usePostSurveySubmit() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: SubmitSurveyPayload) => postSurveySubmitApi(payload),
    onSuccess: () => invalidateAfterSurveySubmit(queryClient),
  });
}
