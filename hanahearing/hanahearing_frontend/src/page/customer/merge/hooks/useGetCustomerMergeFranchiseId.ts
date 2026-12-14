import { useQuery } from '@tanstack/react-query';
import { getCustomerMergeFranchiseIdApi } from '../../../../api/customer/merge';

export const useGetCustomerMergeFranchiseId = (data: any) => {
  return useQuery({
    queryKey: ['getCustomerMergeFranchiseId', data],
    queryFn: () => getCustomerMergeFranchiseIdApi(data),
    enabled: !!data?.franchiseId,
    select: (data) => data?.data?.result ?? [],
  });
};
