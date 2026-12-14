import { useQuery } from '@tanstack/react-query';
import { postDepositBalanceApi } from '../../../api/deposit/deposit_management';

export const usePostDepositBalance = (franchiseId: number | null) => {
  return useQuery({
    queryKey: ['postDepositBalance', franchiseId],
    queryFn: () => postDepositBalanceApi(franchiseId),
    enabled: !!franchiseId,
    select: (data) => data?.data?.result ?? [],
  });
};
