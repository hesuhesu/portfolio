import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postPurchaseApi } from '../../api/purchase';
import { useModal } from '../../common/hooks/useModal';
import { PostPurchaseApiForm } from '../../interface/purchase';

export const usePostPurchase = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (data: PostPurchaseApiForm) => postPurchaseApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getPurchase'],
        });
        handleModal({
          isOpen: true,
          contents: '구매 요청 처리가 완료되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '구매 요청 처리에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '구매 요청 처리에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
