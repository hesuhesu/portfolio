import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postBoardQnACommentApi } from '../../../../api/board/qna';
import { useModal } from '../../../../common/hooks/useModal';
import { useAtomValue } from 'jotai';
import { jwtInfo } from '../../../../common/state';

export const usePostQnAComment = (inquiryId: number) => {
  const jwt = useAtomValue(jwtInfo);
  const { handleModal } = useModal();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => {
      const requestData = {
        ...data,
        franchiseId: jwt?.role === '1' ? 9999 : data.franchiseId,
      };
      return postBoardQnACommentApi(requestData);
    },
    onSuccess: (res) => {
      if (res.data.code === '0000') {
        handleModal({
          isOpen: true,
          title: '등록 성공',
          contents: '1:1문의 댓글 등록이 완료되었습니다.',
          type: 'confirm',
          closeAction: () => {
            queryClient.invalidateQueries({ queryKey: ['getQnAId'] });
          },
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '등록 실패',
        contents: '1:1문의 댓글 등록을 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '등록 실패',
        contents: '1:1문의 댓글 등록을 실패했습니다.',
        type: 'error',
      });
    },
  });
};
