import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateEmaStatConfigApi } from '../../../../api/ema';
import { useModal } from '../../../../common/hooks/useModal';
import { UpdateEmaStatConfigForm } from '../interface';

export const useUpdateEmaStatConfig = () => {
  const queryClient = useQueryClient();
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: ({
      statConfigId,
      data,
    }: {
      statConfigId: number;
      data: UpdateEmaStatConfigForm;
    }) => updateEmaStatConfigApi(statConfigId, data),
    onSuccess: (res) => {
      if (res.data.code === '0000') {
        queryClient.invalidateQueries({ queryKey: ['emaStatConfigs'] });
        handleModal({
          isOpen: true,
          title: '수정 완료',
          contents: '통계 설정이 수정되었습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '수정 실패',
        contents: res?.data?.message || '통계 설정 수정에 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '수정 실패',
        contents: '통계 설정 수정에 실패했습니다.',
        type: 'error',
      });
    },
  });
};
