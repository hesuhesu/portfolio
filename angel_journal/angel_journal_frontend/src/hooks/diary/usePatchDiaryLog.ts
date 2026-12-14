import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchDiaryLogApi } from '../../api/diary';
import { useModal } from '../../common/hooks/useModal';

export const usePatchDiaryLog = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (list: number[]) => patchDiaryLogApi(list),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getDiaryLogStatus'] });
        qc.invalidateQueries({ queryKey: ['getDiaryLog'] });
        qc.invalidateQueries({ queryKey: ['getDiaryLogHistory'] });
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '일지 기록 삭제에 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '일지 기록 삭제에 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
