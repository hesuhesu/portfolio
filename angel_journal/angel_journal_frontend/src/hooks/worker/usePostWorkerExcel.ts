import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postWorkerExcelApi } from '../../api/worker';
import { useModal } from '../../common/hooks/useModal';
import { PostWorkerExcelApiForm } from '../../interface/worker';

export const usePostWorkerExcel = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostWorkerExcelApiForm) => postWorkerExcelApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // qc.invalidateQueries({ queryKey: ['getWorker'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '교직원 추가에 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '교직원 추가에 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
