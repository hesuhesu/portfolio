import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteStatisticsAllManualInputApi } from '../../api/statistics';
import { useModal } from '../../common/hooks/useModal';
import { DeleteStatisticsAllManualInputApiForm } from '../../interface/statistics';

export const useDeleteStatisticsAllManualInput = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: DeleteStatisticsAllManualInputApiForm) =>
      deleteStatisticsAllManualInputApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getStatisticsAllSearch'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents:
          res?.data?.message ?? '통계 데이터 수기입력 삭제에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '통계 데이터 수기입력 삭제에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
