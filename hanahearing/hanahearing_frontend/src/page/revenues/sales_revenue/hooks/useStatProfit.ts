import { useQuery } from '@tanstack/react-query';
import { getStatProfitApi } from '../../../../api/statistics';
import { GetStatProfitApiForm } from '../../../statistics/interface/sales_revenue';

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
