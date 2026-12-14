import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchWorkerOidHealthApi } from '../../api/worker';
import { useModal } from '../../common/hooks/useModal';
import { PatchWorkerOidHealthApiForm } from '../../interface/worker';

export const usePatchWorkerOidHealth = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PatchWorkerOidHealthApiForm) =>
      patchWorkerOidHealthApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getDiaryLogHistory'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '교직원 건강 정보 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '교직원 건강 정보 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
