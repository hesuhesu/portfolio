import { useQuery } from '@tanstack/react-query';
import { GetSurveyApiForm } from '../interface';
import { getSurveySurveyIdApi } from '../../../../api/board/survey';
import Survey from '../Survey';

export const useGetSurveySurveyId = (surveyId: number) => {
  return useQuery({
    queryKey: ['getSurveySurveyId', surveyId],
    queryFn: () => getSurveySurveyIdApi(surveyId),
    enabled: !!surveyId,
    select: (data) => data?.data?.result ?? [],
  });
};
