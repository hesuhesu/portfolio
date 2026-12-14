import { useQuery } from '@tanstack/react-query';
import { getStatTurnoverChartApi } from '../../../../api/statistics';
import dayjs from 'dayjs';
import { GetStatTurnoverChartApiForm } from '../../../statistics/interface/sales_revenue';

export const useGetStatTurnoverChart = (data: GetStatTurnoverChartApiForm) => {
  return useQuery({
    queryKey: ['getStatTurnoverChart', data],
    queryFn: () =>
      getStatTurnoverChartApi({
        ...data,
        startDate: dayjs(data?.startDate).format('YYYY-MM'),
        endDate: dayjs(data?.endDate).format('YYYY-MM'),
      }),
    enabled: !!data?.franchiseId,
    select: (data) => data?.data?.result ?? [],
  });
};
