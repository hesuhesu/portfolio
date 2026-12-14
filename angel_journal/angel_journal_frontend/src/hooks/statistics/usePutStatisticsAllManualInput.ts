import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putStatisticsAllManualInputApi } from '../../api/statistics';
import { useModal } from '../../common/hooks/useModal';
import { PutStatisticsAllManualInputApiForm } from '../../interface/statistics';

export const usePutStatisticsAllManualInput = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PutStatisticsAllManualInputApiForm) =>
      putStatisticsAllManualInputApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getStatisticsAllSearch'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents:
          res?.data?.message ?? '통계 데이터 수기입력 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '통계 데이터 수기입력 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
