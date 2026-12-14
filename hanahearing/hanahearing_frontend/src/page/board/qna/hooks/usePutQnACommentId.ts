import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useModal } from '../../../../common/hooks/useModal';
import { putQnACommentIdApi, putQnAIdApi } from '../../../../api/board/qna';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { useAtomValue } from 'jotai';
import { jwtInfo } from '../../../../common/state';

export const usePutQnACommentId = () => {
  const jwt = useAtomValue(jwtInfo);
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (variables: { id: number; data: any }) => {
      const requestData = {
        ...variables.data,
        franchiseId: jwt?.role === '1' ? 9999 : variables.data.franchiseId,
      };
      return putQnACommentIdApi(variables.id, requestData);
    },

    onSuccess: async (res) => {
      if (res?.data?.code === '0000') {
        await qc.invalidateQueries({ queryKey: ['getQnAId'] });
        handleModal({
          isOpen: true,
          title: '수정 성공',
          contents: '1:1문의 댓글 수정이 완료되었습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '수정 실패',
        contents: '1:1문의 댓글 수정을 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '수정 실패',
        contents: '1:1문의 댓글 수정을 실패했습니다.',
        type: 'error',
      });
    },
  });
};
