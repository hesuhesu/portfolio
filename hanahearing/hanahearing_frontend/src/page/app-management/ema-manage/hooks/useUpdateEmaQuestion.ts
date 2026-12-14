import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateEmaQuestionApi } from '../../../../api/ema';
import { useModal } from '../../../../common/hooks/useModal';
import { UpdateEmaQuestionForm } from '../interface';

export const useUpdateEmaQuestion = () => {
  const queryClient = useQueryClient();
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateEmaQuestionForm }) =>
      updateEmaQuestionApi(id, data),
    onSuccess: (res) => {
      if (res.data.code === '0000') {
        queryClient.invalidateQueries({ queryKey: ['emaQuestionList'] });
        queryClient.invalidateQueries({ queryKey: ['emaQuestionItemList'] });
        handleModal({
          isOpen: true,
          title: '수정 완료',
          contents: '질문이 수정되었습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '수정 실패',
        contents: res?.data?.message || '질문 수정에 실패했습니다.',
        type: 'error',
        depth: 2,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '수정 실패',
        contents: '질문 수정에 실패했습니다.',
        type: 'error',
        depth: 2,
      });
    },
  });
};
