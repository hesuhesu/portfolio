import { useQuery } from '@tanstack/react-query';
import { getIncomingOrdersIdOrderItemsApi } from '../../../../api/incoming/management';

export const useGetIncomingOrdersIdOrderItems = (ordersId: number | null) => {
  return useQuery({
    queryKey: ['getIncomingFranchiseIdOrders', ordersId],
    queryFn: () => getIncomingOrdersIdOrderItemsApi(ordersId!),
    enabled: !!ordersId,
    select: (data) => data?.data?.result ?? [],
  });
};
