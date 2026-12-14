import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createEmaQuestionItemApi } from '../../../../api/ema';
import { useModal } from '../../../../common/hooks/useModal';
import { CreateEmaQuestionItemForm } from '../interface';

export const useCreateEmaQuestionItem = () => {
  const queryClient = useQueryClient();
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: ({
      questionId,
      data,
    }: {
      questionId: number;
      data: CreateEmaQuestionItemForm;
    }) => createEmaQuestionItemApi(questionId, data),
    onSuccess: (res) => {
      if (res.data.code === '0000') {
        queryClient.invalidateQueries({ queryKey: ['emaQuestionItemList'] });
        handleModal({
          isOpen: true,
          title: '등록 완료',
          contents: '문항이 등록되었습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '등록 실패',
        contents: res?.data?.message || '문항 등록에 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '등록 실패',
        contents: '문항 등록에 실패했습니다.',
        type: 'error',
      });
    },
  });
};
