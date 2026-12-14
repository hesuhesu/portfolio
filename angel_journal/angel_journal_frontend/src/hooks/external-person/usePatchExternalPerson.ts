import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchExternalPersonApi } from '../../api/external-person';
import { useModal } from '../../common/hooks/useModal';
import { PatchExternalPersonApiForm } from '../../interface/external-person';

export const usePatchExternalPerson = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: (data: PatchExternalPersonApiForm[]) =>
      patchExternalPersonApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getExternalPerson'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '외부인 정보 수정에 실패했습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        contents: '외부인 정보 수정에 실패했습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};
