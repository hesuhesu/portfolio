import { useQuery } from '@tanstack/react-query';
import { getStatisticsEventApi } from '../../api/statistics';
import { GetStatisticsEventApiForm } from '../../interface/statistics';
import dayjs from 'dayjs';

export const useGetStatisticsEvent = (data: GetStatisticsEventApiForm) => {
  return useQuery({
    queryKey: ['getStatisticsEvent', data],
    queryFn: () =>
      getStatisticsEventApi({
        ...data,
        startDate: dayjs(data.startDate).format('YYYYMMDD'),
        endDate: dayjs(data.endDate).format('YYYYMMDD'),
        keyword: !!data.keyword?.trim() ? data.keyword.trim() : null,
      }),
    enabled: !!data?.schoolOid && !!data?.schoolSub,
    select: (data) => data?.data?.result ?? [],
  });
};
