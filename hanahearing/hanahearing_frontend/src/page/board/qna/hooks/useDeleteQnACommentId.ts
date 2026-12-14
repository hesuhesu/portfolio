import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useModal } from '../../../../common/hooks/useModal';
import { deleteQnACommentIdApi } from '../../../../api/board/qna';

export const useDeleteQnACommentId = () => {
  const queryClient = useQueryClient();
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: (inquiryCommentId: number) =>
      deleteQnACommentIdApi(inquiryCommentId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['getQnAId'] });

      handleModal({
        isOpen: true,
        title: '삭제 성공',
        contents: '삭제가 완료되었습니다.',
        type: 'confirm',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '삭제 실패',
        contents: '댓글 삭제 중 오류가 발생했습니다.',
        type: 'warning',
      });
    },
  });
};
