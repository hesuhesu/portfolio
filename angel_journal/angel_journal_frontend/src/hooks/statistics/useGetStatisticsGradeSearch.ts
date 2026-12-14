import { useQuery } from '@tanstack/react-query';
import { getStatisticsGradeSearchApi } from '../../api/statistics';
import { GetStatisticsGradeSearchApiForm } from '../../interface/statistics';
import dayjs from 'dayjs';

export const useGetStatisticsGradeSearch = (
  data: GetStatisticsGradeSearchApiForm,
) => {
  // console.log(data);
  return useQuery({
    queryKey: ['getStatisticsGradeSearch', data],
    queryFn: () =>
      getStatisticsGradeSearchApi({
        ...data,
        startDate: dayjs(data.startDate).format('YYYYMMDD'),
        endDate: dayjs(data.endDate).format('YYYYMMDD'),
      }),
    enabled: !!data?.schoolOid && !!data?.schoolSub && !!data?.aggregationBasis,
    select: (data) => data?.data?.result ?? [],
  });
};
