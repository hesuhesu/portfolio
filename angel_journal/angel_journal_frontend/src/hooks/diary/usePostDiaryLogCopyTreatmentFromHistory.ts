import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostDiaryLogCopyTreatmentFromHistoryApiForm } from '../../interface/diary';
import { postDiaryLogCopyTreatmentFromHistory } from '../../api/diary';
import { useModal } from '../../common/hooks/useModal';

const usePostDiaryLogCopyTreatmentFromHistory = () => {
  const { handleModal } = useModal();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: PostDiaryLogCopyTreatmentFromHistoryApiForm) =>
      postDiaryLogCopyTreatmentFromHistory(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getDiaryLog'] });
        return;
      }
    },
    onError: (err: any) => {
      // console.log('error', err);
      handleModal({
        isOpen: true,
        contents:
          err?.data?.message ?? '처방 내용 복사 중 오류가 발생했습니다.',
        type: 'alert',
        depth: 2,
      });
    },
  });
};

export default usePostDiaryLogCopyTreatmentFromHistory;
