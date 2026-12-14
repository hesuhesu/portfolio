import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createEmaBranchRuleApi } from '../../../../api/ema';
import { useModal } from '../../../../common/hooks/useModal';

export const useCreateEmaBranchRule = () => {
  const queryClient = useQueryClient();
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: ({
      questionId,
      data,
    }: {
      questionId: number;
      data: Record<string, any>;
    }) => createEmaBranchRuleApi(questionId, data),
    onSuccess: (res) => {
      if (res.data.code === '0000') {
        queryClient.invalidateQueries({ queryKey: ['emaBranchRuleList'] });
        handleModal({
          isOpen: true,
          title: '등록 완료',
          contents: '분기 규칙이 등록되었습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '등록 실패',
        contents: res?.data?.message || '분기 규칙 등록에 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '등록 실패',
        contents: '분기 규칙 등록에 실패했습니다.',
        type: 'error',
      });
    },
  });
};
