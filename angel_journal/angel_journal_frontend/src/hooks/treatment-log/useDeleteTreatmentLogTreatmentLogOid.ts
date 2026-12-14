import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteTreatmentLogTreatmentLogOidApi } from '../../api/treatment-log';
import { useModal } from '../../common/hooks/useModal';

export const useDeleteTreatmentLogTreatmentLogOid = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: ({
      treatmentLogOid,
      schoolOid,
    }: {
      treatmentLogOid: number | null;
      schoolOid: number | null;
    }) => deleteTreatmentLogTreatmentLogOidApi({ treatmentLogOid, schoolOid }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getDiaryLogHistory'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? `처치 기록 삭제에 실패했습니다.`,
        type: 'alert',
      });
    },
    onError: (err) => {
      handleModal({
        isOpen: true,
        contents: `처치 기록 삭제에 실패했습니다.`,
        type: 'alert',
      });
    },
  });
};
