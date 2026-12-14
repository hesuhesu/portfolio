import { useMutation } from '@tanstack/react-query';
import { deleteQnAIdApi } from '../../../../api/board/qna';

export const useDeleteQnAId = () => {
  return useMutation({
    mutationFn: (noticesId: number) => deleteQnAIdApi(noticesId),
  });
};
