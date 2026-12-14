import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postBoardApi } from '../../apis/게시판';
import { useModal } from '../../common/hooks/useModal';
import { PostBoardApiForm } from '../../interfaces/게시판';

export const usePostBoard = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostBoardApiForm) => postBoardApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // qc.invalidateQueries({ queryKey: ['getBoard'] });
        handleModal({
          isOpen: true,
          contents: '게시글 등록이 완료되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '게시글 등록에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '게시글 등록에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
