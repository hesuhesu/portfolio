import { useQuery } from '@tanstack/react-query';
import { getStatisticsWaitSearchApi } from '../../api/statistics';
import { GetStatisticsWaitSearchApiForm } from '../../interface/statistics';
import dayjs from 'dayjs';

export const useGetStatisticsWaitSearch = (
  data: GetStatisticsWaitSearchApiForm,
) => {
  return useQuery({
    queryKey: ['getStatisticsWaitSearch', data],
    queryFn: () =>
      getStatisticsWaitSearchApi({
        ...data,
        startDate: dayjs(data?.startDate).format('YYYYMMDD'),
        endDate: dayjs(data?.endDate).format('YYYYMMDD'),
      }),
    enabled: !!data?.schoolOid,
    select: (data) => data?.data?.result ?? [],
  });
};
