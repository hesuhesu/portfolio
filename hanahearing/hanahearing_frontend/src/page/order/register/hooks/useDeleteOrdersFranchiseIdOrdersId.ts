import { useMutation } from '@tanstack/react-query';
import { deleteOrdersFranchiseIdOrdersIdApi } from '../../../../api/order/orderManagementController';

export const useDeleteOrdersFranchiseIdOrdersId = () => {
  return useMutation({
    mutationFn: ({
      franchiseId,
      ordersId,
    }: {
      franchiseId: number;
      ordersId: number;
    }) => deleteOrdersFranchiseIdOrdersIdApi(franchiseId, ordersId),
    onSuccess: (response) => {
      // 성공 시 별도 처리 없음 (상위 컴포넌트에서 처리)
      console.log('주문 삭제 성공:', response);
    },
    onError: (error) => {
      // 실패 시 로그만 출력 (상위 컴포넌트에서 처리)
      console.error('주문 삭제 실패:', error);
    },
  });
};
