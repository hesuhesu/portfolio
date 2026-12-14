import { useQuery } from '@tanstack/react-query';
import { getOrdersProductAidManufacturerApi } from '../../../../api/order/orderManagementController';

export const useGetOrdersProductAidManufacturer = () => {
  return useQuery({
    queryKey: ['getOrdersProductAidManufacturer'],
    queryFn: () => getOrdersProductAidManufacturerApi(),
    select: (data) => data?.data?.result ?? [],
  });
};
