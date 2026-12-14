import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateEmaBranchRuleApi } from '../../../../api/ema';
import { useModal } from '../../../../common/hooks/useModal';

export const useUpdateEmaBranchRule = () => {
  const queryClient = useQueryClient();
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: ({
      branchId,
      data,
    }: {
      branchId: number;
      data: Record<string, any>;
    }) => updateEmaBranchRuleApi(branchId, data),
    onSuccess: (res) => {
      if (res.data.code === '0000') {
        queryClient.invalidateQueries({ queryKey: ['emaBranchRuleList'] });
        handleModal({
          isOpen: true,
          title: '수정 완료',
          contents: '분기 규칙이 수정되었습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '수정 실패',
        contents: res?.data?.message || '분기 규칙 수정에 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '수정 실패',
        contents: '분기 규칙 수정에 실패했습니다.',
        type: 'error',
      });
    },
  });
};
