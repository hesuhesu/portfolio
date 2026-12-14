import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchBoardApi } from '../../apis/게시판';
import { useModal } from '../../common/hooks/useModal';
import { PatchBoardApiForm } from '../../interfaces/게시판';

export const usePatchBoard = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PatchBoardApiForm) => patchBoardApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // qc.invalidateQueries({ queryKey: ['getBoard'] });
        qc.invalidateQueries({ queryKey: ['getBoardId'] });
        handleModal({
          isOpen: true,
          contents: '게시글 수정이 완료되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '게시글 수정에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '게시글 수정에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
