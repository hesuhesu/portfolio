import { useQuery } from '@tanstack/react-query';
import { getStatTurnoverApi } from '../../../../api/statistics';
import dayjs from 'dayjs';
import { GetStatTurnoverApiForm } from '../../../statistics/interface/sales_revenue';

export const useGetStatTurnover = (data: GetStatTurnoverApiForm) => {
  return useQuery({
    queryKey: ['getStatTurnover', data],
    queryFn: () =>
      getStatTurnoverApi({
        ...data,
        startDate: dayjs(data?.startDate).format('YYYY-MM'),
        endDate: dayjs(data?.endDate).format('YYYY-MM'),
      }),
    enabled: !!data?.franchiseId,
    select: (data) => data?.data?.result ?? [],
  });
};
