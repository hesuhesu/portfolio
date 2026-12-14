import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteSymptomLogSymptomLogOidApi } from '../../api/symptom';
import { useModal } from '../../common/hooks/useModal';

export const useDeleteSymptomLogSymptomLogOid = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: ({
      symptomLogOid,
      schoolOid,
    }: {
      symptomLogOid: number | null;
      schoolOid: number | null;
    }) =>
      deleteSymptomLogSymptomLogOidApi({
        symptomLogOid: symptomLogOid,
        schoolOid: schoolOid,
      }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getDiaryLogHistory'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '증상 기록 삭제에 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '증상 기록 삭제에 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
