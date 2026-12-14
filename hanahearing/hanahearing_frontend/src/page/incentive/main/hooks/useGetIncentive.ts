import { useQuery } from '@tanstack/react-query';
import { getIncentiveApi } from '../../../../api/incentive';
import { GetIncentiveApiForm } from '../interface';

export const useGetIncentive = (data: GetIncentiveApiForm) => {
  return useQuery({
    queryKey: ['getIncentive', data],
    queryFn: () => getIncentiveApi(data),
    enabled: !!data?.franchiseId,
    select: (data) => data?.data?.result ?? [],
  });
};
