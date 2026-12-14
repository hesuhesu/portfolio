import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchExternalPersonOidHealthApi } from '../../api/external-person';
import { useModal } from '../../common/hooks/useModal';
import { PatchExternalPersonOidHealthApiForm } from '../../interface/external-person';

export const usePatchExternalPersonOidHealth = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PatchExternalPersonOidHealthApiForm) =>
      patchExternalPersonOidHealthApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getDiaryLogHistory'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents:
          res?.data?.message ??
          '외부학생/기타외부인 건강상태 수정에 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '외부학생/기타외부인 건강상태 수정에 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
