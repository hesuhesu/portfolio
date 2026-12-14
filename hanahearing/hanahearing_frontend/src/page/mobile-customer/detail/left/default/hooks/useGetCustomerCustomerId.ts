import { useQuery } from '@tanstack/react-query';
import { getCustomerCustomerIdApi } from '../../../../../../api/customer';

export const useGetCustomerCustomerId = (customerId: number | null) => {
  return useQuery({
    queryKey: ['getCustomerCustomerId', customerId],
    queryFn: () => getCustomerCustomerIdApi(customerId),
    enabled: !!customerId,
    select: (data) => data?.data?.result ?? [],
  });
};
