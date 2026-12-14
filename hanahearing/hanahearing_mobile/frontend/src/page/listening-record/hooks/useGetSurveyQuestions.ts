import { useQuery } from '@tanstack/react-query';
import { getSurveyQuestionsApi } from '@/api/ema';

/** EMA 설문 문항·분기 규칙 조회 */
export function useGetSurveyQuestions() {
  return useQuery({
    queryKey: ['emaSurveyQuestions'],
    queryFn: getSurveyQuestionsApi,
    staleTime: 1000 * 60 * 30,
  });
}
