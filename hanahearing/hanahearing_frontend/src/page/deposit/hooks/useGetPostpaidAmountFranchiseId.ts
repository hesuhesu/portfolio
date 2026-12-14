import { useQuery } from '@tanstack/react-query';
import { getPostpaidAmountFranchiseIdApi } from '../../../api/deposit/post_deposit_management';

export const useGetPostpaidAmountFranchiseId = (franchiseId: number | null) => {
  return useQuery({
    queryKey: ['getPostpaidAmountFranchiseId', franchiseId],
    queryFn: () => getPostpaidAmountFranchiseIdApi(franchiseId),
    enabled: !!franchiseId,
    select: (data) => data?.data?.result ?? [],
  });
};
