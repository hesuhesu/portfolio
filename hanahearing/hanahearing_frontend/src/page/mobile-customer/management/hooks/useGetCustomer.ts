import { useQuery } from '@tanstack/react-query';
import { GetCustomerApiForm } from '../interface';
import { getCustomerApi } from '../../../../api/customer';

export const useGetCustomer = (data: GetCustomerApiForm) => {
  return useQuery({
    queryKey: ['getCustomer', data],
    queryFn: () =>
      getCustomerApi({
        ...data,
        isActive: String(data?.isActive),
      }),
    enabled: !!data?.franchiseId,
    select: (data) => data?.data?.result ?? [],
  });
};
