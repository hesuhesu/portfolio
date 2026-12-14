import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postMaterialRequestListApi } from '../../api/material';
import { useModal } from '../../common/hooks/useModal';
import { PostMaterialRequestListApiForm } from '../../interface/material';

export const usePostMaterialRequestList = (depth: number = 9) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();

  const deleteModal = () => {
    resetModal(5);
    resetModal(4);
    resetModal(3);
    resetModal(2);
    resetModal(1);
  };

  return useMutation({
    mutationFn: (data: PostMaterialRequestListApiForm[]) =>
      postMaterialRequestListApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getMaterialRequest'],
        });
        handleModal({
          isOpen: true,
          contents: '요청이 완료되었습니다.',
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
        contents: res?.data?.message ?? '자재 지급 요청 처리에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '자재 지급 요청 처리에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
