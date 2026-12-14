import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postPurchaseProductIdApi } from '../../api/purchase';
import { useModal } from '../../common/hooks/useModal';

export const usePostPurchaseProductId = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();

  return useMutation({
    mutationFn: ({
      id,
      materialId,
    }: {
      id: number | null;
      materialId: number | null;
    }) => postPurchaseProductIdApi({ id: id, materialId: materialId }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getPurchaseDetailId'],
        });
        qc.invalidateQueries({
          queryKey: ['getPurchaseTotal'],
        });
        handleModal({
          isOpen: true,
          contents: '품목 변경이 완료되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '품목 변경에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '품목 변경에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
