import { useQuery } from '@tanstack/react-query';
import { getIncentiveTotalApi } from '../../../../api/incentive';
import { GetIncentiveTotalApiForm } from '../interface';

export const useGetIncentiveTotal = (data: GetIncentiveTotalApiForm) => {
  return useQuery({
    queryKey: ['getIncentiveTotal', data],
    queryFn: () => getIncentiveTotalApi(data),
    enabled: !!data?.franchiseId,
    select: (data) => data?.data?.result,
  });
};
