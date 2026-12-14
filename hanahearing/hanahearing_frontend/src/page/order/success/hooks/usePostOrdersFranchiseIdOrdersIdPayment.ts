import { useMutation } from '@tanstack/react-query';
import { postOrdersFranchiseIdOrdersIdPaymentApi } from '../../../../api/order/orderManagementController';
import { PostOrdersFranchiseIdOrdersIdPaymentApiForm } from '../../interface/register';

export const usePostOrdersFranchiseIdOrdersIdPayment = () => {
  return useMutation({
    mutationFn: ({
      franchiseId,
      ordersId,
      data,
    }: {
      franchiseId: number;
      ordersId: number;
      data: PostOrdersFranchiseIdOrdersIdPaymentApiForm;
    }) => postOrdersFranchiseIdOrdersIdPaymentApi(franchiseId, ordersId, data),
  });
};
