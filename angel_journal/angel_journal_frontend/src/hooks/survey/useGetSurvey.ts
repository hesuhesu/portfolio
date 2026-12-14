import { useQuery } from '@tanstack/react-query';
import { getSurveyApi } from '../../api/survey';

export const useGetSurvey = (link: string) => {
  return useQuery({
    queryKey: ['getSurvey', link],
    queryFn: () => getSurveyApi(link),
    enabled: !!link,
    select: (data) => data?.data?.result ?? [],
    meta: { showSpinner: false },
  });
};
