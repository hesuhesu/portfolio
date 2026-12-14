import { useQuery } from '@tanstack/react-query';
import { getSurveyListApi } from '../../api/survey';
import { GetSurveyListApiForm } from '../../interface/survey';

export const useGetSurveyList = (data: GetSurveyListApiForm, key: string) => {
  return useQuery({
    queryKey: ['getSurveyList', data],
    queryFn: () => getSurveyListApi(data),
    enabled: !!data?.schoolOid && key === '서식생성',
    select: (data) => data?.data?.result ?? [],
  });
};
