import { useQuery } from '@tanstack/react-query';
import { getOrdersProductAidCategoryApi } from '../../../../api/order/orderManagementController';

export const useGetOrdersProductAidCategory = () => {
  return useQuery({
    queryKey: ['ordersProductAidCategory'],
    queryFn: () => getOrdersProductAidCategoryApi(),
    select: (data) => data?.data?.result ?? [],
  });
};
