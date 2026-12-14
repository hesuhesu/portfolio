import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { GetStatProfitApiForm } from '../../interface/sales_revenue';
import { getStatProfitApi } from '../../../../api/statistics';

export const useGetStatProfit = (data: GetStatProfitApiForm) => {
  return useQuery({
    queryKey: ['getStatProfit', data],
    queryFn: () =>
      getStatProfitApi({
        ...data,
      }),
    // enabled: !!data?.,
    select: (data) => data?.data?.result ?? [],
  });
};
