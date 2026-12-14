import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchEmaQuestionItemActiveApi } from '../../../../api/ema';
import { useModal } from '../../../../common/hooks/useModal';

export const usePatchEmaQuestionItemActive = () => {
  const queryClient = useQueryClient();
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: ({ id, isActive }: { id: number; isActive: boolean }) =>
      patchEmaQuestionItemActiveApi(id, { isActive }),
    onSuccess: (res) => {
      if (res.data.code === '0000') {
        queryClient.invalidateQueries({ queryKey: ['emaQuestionItemList'] });
        handleModal({
          isOpen: true,
          title: '상태 변경 완료',
          contents: '문항 활성 상태가 변경되었습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '상태 변경 실패',
        contents: res?.data?.message || '상태 변경에 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '상태 변경 실패',
        contents: '상태 변경에 실패했습니다.',
        type: 'error',
      });
    },
  });
};
