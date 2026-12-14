import { useMutation } from '@tanstack/react-query';
import { postSurveyStartApi } from '@/api/ema';

export type PostSurveyStartVariables = {
  dailySequence?: number;
};

/** EMA 기록 회차 시작 — dailySequence 미지정 시 1~4차 불시 검사 규칙 */
export function usePostSurveyStart() {
  return useMutation({
    mutationFn: ({ dailySequence }: PostSurveyStartVariables = {}) =>
      postSurveyStartApi(dailySequence),
  });
}
