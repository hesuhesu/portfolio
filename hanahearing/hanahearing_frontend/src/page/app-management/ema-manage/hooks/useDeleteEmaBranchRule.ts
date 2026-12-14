import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteEmaBranchRuleApi } from '../../../../api/ema';
import { useModal } from '../../../../common/hooks/useModal';

export const useDeleteEmaBranchRule = () => {
  const queryClient = useQueryClient();
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: (branchId: number) => deleteEmaBranchRuleApi(branchId),
    onSuccess: (res) => {
      if (res.data.code === '0000') {
        queryClient.invalidateQueries({ queryKey: ['emaBranchRuleList'] });
        handleModal({
          isOpen: true,
          title: '삭제 완료',
          contents: '분기 규칙이 삭제되었습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '삭제 실패',
        contents: res?.data?.message || '분기 규칙 삭제에 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '삭제 실패',
        contents: '분기 규칙 삭제에 실패했습니다.',
        type: 'error',
      });
    },
  });
};
