import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postPurchasePaymentIdApi } from '../../api/purchase';
import { useModal } from '../../common/hooks/useModal';
import { PostPurchasePaymentIdApiForm } from '../../interface/purchase';

export const usePostPurchasePaymentId = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();

  const deleteModal = () => {
    resetModal(5);
    resetModal(4);
    resetModal(3);
    resetModal(2);
  };

  return useMutation({
    mutationFn: (data: PostPurchasePaymentIdApiForm) =>
      postPurchasePaymentIdApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getPurchaseHistoryId'],
        });
        qc.invalidateQueries({
          queryKey: ['getPurchaseDetailId'],
        });
        qc.invalidateQueries({
          queryKey: ['getPurchase'],
        });
        handleModal({
          isOpen: true,
          contents: '지급완료로 상태가 변경되었습니다.',
          type: 'alert',
          depth: depth,
          closeAction: () => {
            deleteModal();
          },
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents:
          res?.data?.message ?? '지급완료로 상태 변경에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '지급완료로 상태 변경에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
