import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteBoardApi } from '../../apis/게시판';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import { useModal } from '../../common/hooks/useModal';
import { DeleteBoardApiForm } from '../../interfaces/게시판';

export const useDeleteBoard = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (data: DeleteBoardApiForm) => deleteBoardApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // qc.invalidateQueries({ queryKey: ['getBoard'] });
        handleModal({
          isOpen: true,
          contents: '게시글 삭제가 완료되었습니다.',
          type: 'alert',
          depth: depth,
          closeAction: () => {
            goToNavigation('board', {}, true);
          },
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '게시글 삭제에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '게시글 삭제에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
