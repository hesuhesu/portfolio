import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postTreatmentLogApi } from '../../api/treatment-log';
import { useModal } from '../../common/hooks/useModal';
import { PostTreatmentLogApiForm } from '../../interface/treatment-log';

export const usePostTreatmentLog = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostTreatmentLogApiForm) => postTreatmentLogApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getDiaryLogHistory'] });
        return;
      }

      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? `처치 기록 생성에 실패했습니다.`,
        type: 'alert',
      });
    },
    onError: (err, mode) => {
      handleModal({
        isOpen: true,
        contents: `처치 기록 생성에 실패했습니다.`,
        type: 'alert',
      });
    },
  });
};
