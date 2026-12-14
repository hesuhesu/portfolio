import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postSymptomLogApi } from '../../api/symptom';
import { useModal } from '../../common/hooks/useModal';
import { PostSymptomLogApiForm } from '../../interface/symptom-log';

export const usePostSymptomLog = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostSymptomLogApiForm) => postSymptomLogApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getDiaryLogHistory'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '증상 기록 생성에 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '증상 기록 생성에 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
