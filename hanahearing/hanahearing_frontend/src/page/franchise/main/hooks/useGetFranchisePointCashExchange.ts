import { useQuery } from '@tanstack/react-query';
import { getFranchisePointCashExchangeApi } from '../../../../api/franchise/main';
import { GetPointCashExchangeSearchForm } from '../../interface/main';

export const useGetFranchisePointCashExchange = (
  params: GetPointCashExchangeSearchForm | null,
) => {
  return useQuery({
    queryKey: [
      'getFranchisePointCashExchange',
      params?.franchiseId,
      params?.year,
      params?.month,
    ],
    queryFn: () => getFranchisePointCashExchangeApi(params!),
    enabled:
      params !== null &&
      params.franchiseId !== null &&
      params.franchiseId !== undefined &&
      params.year > 0 &&
      params.month > 0,
    select: (data) => data?.data?.result ?? { list: [], totalCount: 0 },
  });
};
