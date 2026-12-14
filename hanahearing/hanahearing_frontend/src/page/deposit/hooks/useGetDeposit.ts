import { useQuery } from '@tanstack/react-query';
import { getDepositApi } from '../../../api/deposit/deposit_management';
import { GetDepositApiForm } from '../interface/deposit';

export const useGetDeposit = (data: GetDepositApiForm) => {
  return useQuery({
    queryKey: ['getDeposit', data],
    queryFn: () => getDepositApi(data),

    select: (data) => data?.data?.result ?? [],
  });
};
