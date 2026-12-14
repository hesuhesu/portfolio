import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { GetStatProfitChartApiForm } from '../../interface/sales_revenue';
import { getStatProfitChartApi } from '../../../../api/statistics';

export const useGetStatProfitChart = (data: GetStatProfitChartApiForm) => {
  return useQuery({
    queryKey: ['getStatProfitChart', data],
    queryFn: () =>
      getStatProfitChartApi({
        ...data,
        startDate: dayjs(data?.startDate).format('YYYY-MM'),
        endDate: dayjs(data?.endDate).format('YYYY-MM'),
      }),
    select: (data) => data?.data?.result ?? [],
  });
};
