import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useLocation } from 'react-router-dom';
import { postPurchaseListApi } from '../../api/purchase';
import { useModal } from '../../common/hooks/useModal';
import { PostPurchaseListApiForm } from '../../interface/purchase';

export const usePostPurchaseList = (
  depth: number = 10,
  elsePurchase: boolean = false,
) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();

  const location = useLocation();

  const isMobile = location.pathname.includes('/m/');

  const deleteModal = () => {
    resetModal(5);
    resetModal(4);
    resetModal(3);
    resetModal(2);
  };

  return useMutation({
    mutationFn: (data: PostPurchaseListApiForm[]) => postPurchaseListApi(data),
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
          contents: elsePurchase
            ? '나머지 수량이 구매요청으로 처리되었습니다.'
            : '구매 요청 처리되었습니다.',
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
        contents: res?.data?.message ?? '구매 요청에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '구매 요청에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
