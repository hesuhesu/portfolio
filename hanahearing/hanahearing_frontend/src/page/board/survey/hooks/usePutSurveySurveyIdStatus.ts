import { useMutation } from '@tanstack/react-query';
import { putSurveySurveyIdStatusApi } from '../../../../api/board/survey';

export const usePutSurveySurveyIdStatus = () => {
  return useMutation({
    mutationFn: ({
      surveyId,
      status,
    }: {
      surveyId: number | null;
      status: number;
    }) => putSurveySurveyIdStatusApi(surveyId, status),
  });
};
