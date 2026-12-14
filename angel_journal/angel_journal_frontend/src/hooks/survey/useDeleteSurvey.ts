import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteSurveyApi } from '../../api/survey';
import { useModal } from '../../common/hooks/useModal';

export const useDeleteSurvey = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: ({
      oid,
      schoolOid,
    }: {
      oid: string;
      schoolOid: number | null;
    }) => deleteSurveyApi({ oid: oid, schoolOid: schoolOid }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getSurveyList'],
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '설문 삭제 실패.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '설문 삭제 실패.',
        type: 'alert',
      });
    },
  });
};
