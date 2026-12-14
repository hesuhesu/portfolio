import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useLocation } from 'react-router-dom';
import { postMaterialRequestRetryIdApi } from '../../api/material';
import { useModal } from '../../common/hooks/useModal';

export const usePostMaterialRequestRetryId = (depth: number = 9) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();

  const location = useLocation();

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
    }: {
      id: number | null;
      comment: string;
      quantity: number;
    }) =>
      postMaterialRequestRetryIdApi({
        id: id,
        comment: comment,
        quantity: quantity,
      }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getMaterialRequestHistoryId'],
        });
        qc.invalidateQueries({
          queryKey: ['getMaterialRequestDetailId'],
        });
        qc.invalidateQueries({
          queryKey: ['getMaterialRequest'],
        });
        handleModal({
          isOpen: true,
          contents: '요청 처리되었습니다.',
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
        contents: res?.data?.message ?? '요청 처리에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '요청 처리에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
