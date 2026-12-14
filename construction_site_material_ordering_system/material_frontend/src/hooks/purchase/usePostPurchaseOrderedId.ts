import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postPurchaseOrderedIdApi } from '../../api/purchase';
import { useModal } from '../../common/hooks/useModal';

export const usePostPurchaseOrderedId = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();

  const deleteModal = () => {
    resetModal(5);
    resetModal(4);
    resetModal(3);
    resetModal(2);
  };

  return useMutation({
    mutationFn: ({
      id,
      comment,
      quantity,
      dueDate,
    }: {
      id: number | null;
      comment: string;
      quantity: number;
      dueDate: string;
    }) => postPurchaseOrderedIdApi({ id, comment, quantity, dueDate }),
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
          contents: '발주완료로 상태가 변경되었습니다.',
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
          res?.data?.message ?? '발주완료로 상태 변경에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '발주완료로 상태 변경에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
