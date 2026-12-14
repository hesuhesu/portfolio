import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchSymptomLogOidContentApi } from '../../api/symptom';
import { useModal } from '../../common/hooks/useModal';

export const usePatchSymptomLogOidContent = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: async ({
      symptomLogOid,
      symptom,
    }: {
      symptomLogOid: number | null;
      symptom: string;
    }) =>
      patchSymptomLogOidContentApi({
        symptomLogOid: symptomLogOid,
        symptom: symptom,
      }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getDiaryLogHistory'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '병명 정보 수정에 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '병명 정보 수정에 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
