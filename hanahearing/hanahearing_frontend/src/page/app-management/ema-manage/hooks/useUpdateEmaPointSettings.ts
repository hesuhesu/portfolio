import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateEmaPointSettingsApi } from '../../../../api/ema';
import { useModal } from '../../../../common/hooks/useModal';

type ParamType = {
  policyName: string;
  value: number;
};

export const useUpdateEmaPointSettings = () => {
  const queryClient = useQueryClient();
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: (data: ParamType[]) => updateEmaPointSettingsApi(data), // ✅ 바로 받음
    onSuccess: (res) => {
      if (res.data.code === '0000') {
        queryClient.invalidateQueries({ queryKey: ['emaPointSettings'] });
        handleModal({
          isOpen: true,
          title: '수정 완료',
          contents: '적립금이 수정되었습니다.',
          type: 'confirm',
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '수정 실패',
        contents: res?.data?.message || '적립금 수정에 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '수정 실패',
        contents: '적립금 수정에 실패했습니다.',
        type: 'error',
      });
    },
  });
};
