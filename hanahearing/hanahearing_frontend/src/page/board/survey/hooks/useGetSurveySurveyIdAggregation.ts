import { useQuery } from '@tanstack/react-query';
import { getSurveySurveyIdAggregationApi } from '../../../../api/board/survey';

export const useGetSurveySurveyIdAggregation = (surveyId: number) => {
  return useQuery({
    queryKey: ['getSurveySurveyIdAggregation', surveyId],
    queryFn: () => getSurveySurveyIdAggregationApi(surveyId),
    enabled: !!surveyId,
    select: (data) => data?.data?.result ?? [],
  });
};
