import { useQuery } from '@tanstack/react-query';
import { getOrdersFranchiseIdOrdersIdPaymentApi } from '../../../../api/order/orderManagementController';

export const useGetOrdersFranchiseIdOrdersIdPayment = ({
  franchiseId,
  ordersId,
}: {
  franchiseId: number | null;
  ordersId: number | null;
}) => {
  return useQuery({
    queryKey: ['getOrdersFranchiseIdOrdersIdPayment', franchiseId, ordersId],
    queryFn: () =>
      getOrdersFranchiseIdOrdersIdPaymentApi(franchiseId, ordersId),
    enabled: franchiseId !== null && ordersId !== null,
    select: (data) => data?.data?.result ?? [],
  });
};
