import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteStatisticsWaitApi } from '../../api/statistics';
import { useModal } from '../../common/hooks/useModal';

export const useDeleteStatisticsWait = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (waitOids: number[]) => deleteStatisticsWaitApi(waitOids),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getStatisticsWaitSearch'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '통계 대기 기록 삭제에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '통계 대기 기록 삭제에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
