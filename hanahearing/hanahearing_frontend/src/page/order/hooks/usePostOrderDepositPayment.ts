import { useMutation, UseMutationOptions } from '@tanstack/react-query';
import { postOrderDepositPaymentApi } from '../../../api/order/orderManagementController';
import {
  OrderDepositPaymentRes,
  PostOrderDepositPaymentApiForm,
} from '../interface/register';
import { DefaultResType } from '../../../common/types/response';

interface UsePostOrderDepositPaymentParams {
  franchiseId: number;
  ordersId: number;
  data: PostOrderDepositPaymentApiForm;
}

export const usePostOrderDepositPayment = (
  options?: UseMutationOptions<
    DefaultResType<OrderDepositPaymentRes>,
    any,
    UsePostOrderDepositPaymentParams
  >,
) => {
  return useMutation({
    mutationFn: ({
      franchiseId,
      ordersId,
      data,
    }: UsePostOrderDepositPaymentParams) =>
      postOrderDepositPaymentApi(franchiseId, ordersId, data),
    ...options,
  });
};
