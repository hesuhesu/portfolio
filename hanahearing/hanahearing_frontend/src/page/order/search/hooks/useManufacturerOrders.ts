import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateManufacturerStatus } from '../../../../api/order/manufacturer';

/**
 * 제조사 주문 상태 업데이트 뮤테이션 훅
 * @returns useMutation 결과
 */
export const useUpdateManufacturerStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      ordersId,
      statusType,
    }: {
      ordersId: number;
      statusType: 'processed' | 'hold' | 'canceled';
    }) => updateManufacturerStatus(ordersId, statusType),
    onSuccess: () => {
      // 주문 목록 캐시 무효화하여 최신 상태 재조회
      queryClient.invalidateQueries({ queryKey: ['getManufacturerOrders'] });
    },
    onError: (error: any) => {
      console.error('Failed to update manufacturer status:', error);
    },
  });
};
