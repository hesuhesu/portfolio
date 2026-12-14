import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteTestApi } from '../../api/test';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import { useModal } from '../../common/hooks/useModal';

export const useDeleteTest = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: () => deleteTestApi(),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        handleModal({
          isOpen: true,
          contents: '계정 삭제 처리가 완료되었습니다.',
          type: 'alert',
          depth: depth,
          closeAction: () => {
            goToNavigation('login', {}, false);
          },
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '계정 삭제 처리에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '계정 삭제 처리에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
