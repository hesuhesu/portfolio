import { useMutation } from '@tanstack/react-query';
import { postOrdersPgPaymentsInitApi } from '../../../../api/order/orderManagementController';
import { PostOrdersPgPaymentsInitApiForm } from '../../interface/register';

export const usePostOrdersPgPaymentInit = () => {
  return useMutation({
    mutationFn: (data: PostOrdersPgPaymentsInitApiForm) =>
      postOrdersPgPaymentsInitApi(data),
  });
};
