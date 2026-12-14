import { useQuery } from '@tanstack/react-query';
import { getOrdersFranchiseIdOrdersIdApi } from '../../../../api/order/orderManagementController';

export const useGetOrdersFranchiseIdOrdersId = (
  franchiseId: number,
  ordersId: number,
) => {
  return useQuery({
    queryKey: ['getOrdersFranchiseIdOrdersId', franchiseId, ordersId],
    queryFn: () => getOrdersFranchiseIdOrdersIdApi(franchiseId, ordersId),
    enabled: franchiseId !== null && ordersId !== null,
    select: (data) => data?.data?.result ?? [],
  });
};
