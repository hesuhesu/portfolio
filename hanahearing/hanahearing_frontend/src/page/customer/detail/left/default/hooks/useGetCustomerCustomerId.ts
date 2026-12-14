import { useQuery } from '@tanstack/react-query';
import { getCustomerCustomerIdApi } from '../../../../../../api/customer';

export const useGetCustomerCustomerId = (customerId: number | null) => {
  return useQuery({
    queryKey: ['getCustomerCustomerId', customerId],
    queryFn: () => getCustomerCustomerIdApi(customerId),
    enabled: !!customerId,
    // []는 truthy라 DetailLeft가 franchiseIdAtom을 비우므로, 없으면 undefined
    select: (data) => data?.data?.result ?? undefined,
  });
};
