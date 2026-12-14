import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteFittingOrderManagementDocumentApi } from '../../../api/bill/management';
import { useModal } from '../../../common/hooks/useModal';

export const useDeleteFittingOrderManagementDocument = () => {
  const { handleModal } = useModal();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number[]) => deleteFittingOrderManagementDocumentApi(id),
    onSuccess: async (res) => {
      await queryClient.invalidateQueries({
        queryKey: ['getFittingOrderManagementSearch'],
      });
      handleModal({
        isOpen: true,
        title: '삭제 완료',
        contents: res?.data?.message || '삭제하였습니다.',
        type: 'confirm',
      });
    },
    onError: (res) => {
      handleModal({
        isOpen: true,
        title: '삭제 실패',
        contents: res.message || '삭제 중 문제가 발생하였습니다.',
        type: 'error',
      });
    },
  });
};
