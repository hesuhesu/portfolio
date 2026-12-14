import { useQuery } from '@tanstack/react-query';
import { getSurveyOidStatisticApi } from '../../api/survey';

export const useGetSurveyOidStatistic = (oid: number | null) => {
  return useQuery({
    queryKey: ['getSurveyOidStatistic', oid],
    queryFn: () => getSurveyOidStatisticApi(oid),
    enabled: !!oid,
    select: (data) => data?.data?.result ?? [],
  });
};
