import { useQuery } from '@tanstack/react-query';
import { getStatisticsAllSearchApi } from '../../api/statistics';
import { GetStatisticsAllSearchApiForm } from '../../interface/statistics';
import dayjs from 'dayjs';

export const useGetStatisticsAllSearch = (
  data: GetStatisticsAllSearchApiForm,
) => {
  return useQuery({
    queryKey: ['getStatisticsAllSearch', data],
    queryFn: () =>
      getStatisticsAllSearchApi({
        ...data,
        startYearMonth: dayjs(data?.startYearMonth).format('YYYYMM'),
        endYearMonth: dayjs(data?.endYearMonth).format('YYYYMM'),
      }),
    enabled: !!data?.schoolOid && !!data?.schoolSub,
    select: (data) => data?.data?.result ?? [],
  });
};
