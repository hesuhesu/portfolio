import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useModal } from '../../../../common/hooks/useModal';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { postOrdersIdCheckApi } from '../../../../api/order/orderManagementController';

export const usePostOrdersIdCheck = () => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (ordersId: number) => postOrdersIdCheckApi(ordersId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['getOrdersFranchiseIdList'] });
      handleModal({
        isOpen: true,
        title: '처리 성공',
        contents: '주문 처리가 완료되었습니다.',
        type: 'confirm',
      });
      return;
    },
    onError: (error) => {
      console.error('error:', error);
      handleModal({
        isOpen: true,
        title: '처리 실패',
        contents: '주문 처리를 실패했습니다.',
        type: 'error',
      });
    },
  });
};
