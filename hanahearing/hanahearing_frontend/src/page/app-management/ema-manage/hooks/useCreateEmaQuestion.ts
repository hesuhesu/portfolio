import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createEmaQuestionApi } from '../../../../api/ema';
import { useModal } from '../../../../common/hooks/useModal';
import { CreateEmaQuestionForm } from '../interface';

export const useCreateEmaQuestion = () => {
  const queryClient = useQueryClient();
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: (data: CreateEmaQuestionForm) => createEmaQuestionApi(data),
    onSuccess: (res) => {
      if (res.data.code === '0000') {
        queryClient.invalidateQueries({ queryKey: ['emaQuestionList'] });
        handleModal({
          isOpen: true,
          title: '등록 완료',
          contents: '질문이 등록되었습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '등록 실패',
        contents: res?.data?.message || '질문 등록에 실패했습니다.',
        type: 'error',
        depth: 2,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '등록 실패',
        contents: '질문 등록에 실패했습니다.',
        type: 'error',
        depth: 2,
      });
    },
  });
};
