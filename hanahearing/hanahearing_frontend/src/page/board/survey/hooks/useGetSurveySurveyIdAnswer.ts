import { useQuery } from '@tanstack/react-query';
import { getSurveySurveyIdAnswerApi } from '../../../../api/board/survey';

export const useGetSurveySurveyIdAnswer = (
  surveyId: number,
  userId: number,
) => {
  return useQuery({
    queryKey: ['getSurveySurveyIdAnswer', surveyId, userId],
    queryFn: () => getSurveySurveyIdAnswerApi(surveyId, userId),
    enabled: !!surveyId && !!userId,
    select: (data) => data?.data?.result ?? [],
  });
};
