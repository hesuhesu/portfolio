import { useQuery } from '@tanstack/react-query';
import { getOrdersFranchiseIdOrdersIdOrdersItemIdDocumentApi } from '../../../../api/order/orderManagementController';

export const useGetOrdersFranchiseIdOrdersIdOrdersItemIdDocument = (
  franchiseId: number | null,
  ordersId: number | null,
  ordersItemId: number | null,
) => {
  return useQuery({
    queryKey: [
      'getOrdersFranchiseIdOrdersIdOrdersItemIdDocument',
      franchiseId,
      ordersId,
      ordersItemId,
    ],
    queryFn: () =>
      getOrdersFranchiseIdOrdersIdOrdersItemIdDocumentApi(
        franchiseId,
        ordersId,
        ordersItemId,
      ),
    enabled: franchiseId !== null && ordersId !== null && ordersId !== null,
    select: (data) => data?.data?.result ?? [],
  });
};
