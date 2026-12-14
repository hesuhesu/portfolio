import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useModal } from '../../../../common/hooks/useModal';
import { updateManufacturerOrderItemStatusApi } from '../../../../api/order/manufacturer';

interface UpdateStatusParams {
  ordersItemId: number;
  statusType: 'processed' | 'hold' | 'canceled';
  cancelReason?: string;
  franchiseId: number;
  ordersId: number;
}

export const useUpdateManufacturerOrderItemStatus = () => {
  const { handleModal } = useModal();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      ordersItemId,
      statusType,
      cancelReason,
    }: UpdateStatusParams) => {
      const res = await updateManufacturerOrderItemStatusApi(
        ordersItemId,
        statusType,
        cancelReason,
      );

      if (res?.data?.code === '0000') {
        return res.data;
      }

      throw new Error(res?.data?.message || '상태 업데이트 실패');
    },
    onSuccess: (data, variables) => {
      // 주문 상세 데이터 캐시 무효화하여 최신 상태 재조회
      queryClient.invalidateQueries({
        queryKey: [
          'getOrdersFranchiseIdOrdersId',
          variables.franchiseId,
          variables.ordersId,
        ],
      });

      handleModal({
        isOpen: true,
        type: 'confirm',
        contents: '상태가 업데이트되었습니다.',
      });
    },
    onError: (error: Error) => {
      handleModal({
        isOpen: true,
        type: 'error',
        contents: error.message || '상태 업데이트에 실패했습니다.',
      });
    },
  });
};
