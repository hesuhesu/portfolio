import { useQuery } from '@tanstack/react-query';
import { getDepositDepositIdApi } from '../../../api/deposit/deposit_management';

export const useGetDepositDepositId = (
  depositTransactionId: number | null,
  enabled?: boolean,
) => {
  return useQuery({
    queryKey: ['getDepositDepositId', depositTransactionId],
    queryFn: () => getDepositDepositIdApi(depositTransactionId),
    enabled: enabled ?? !!depositTransactionId,
    select: (data) => data?.data?.result ?? [],
  });
};
