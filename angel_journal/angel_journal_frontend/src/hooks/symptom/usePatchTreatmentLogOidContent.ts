import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useModal } from '../../common/hooks/useModal';
import { patchTreatmentLogOidContentApi } from '../../api/treatment-log';

export const usePatchTreatmentLogOidContent = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: async ({
      treatmentLogOid,
      treatment,
    }: {
      treatmentLogOid: number | null;
      treatment: string;
    }) =>
      patchTreatmentLogOidContentApi({
        treatmentLogOid: treatmentLogOid,
        treatment: treatment,
      }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getDiaryLogHistory'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '처치 내용 수정에 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '처치 내용 수정에 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
