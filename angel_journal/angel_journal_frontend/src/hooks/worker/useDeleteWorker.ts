import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteWorkerApi } from '../../api/worker';
import { useModal } from '../../common/hooks/useModal';

export const useDeleteWorker = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (workerOid: number[]) => deleteWorkerApi(workerOid),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // qc.invalidateQueries({ queryKey: ['getWorker'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '교직원 삭제에 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '교직원 삭제에 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
