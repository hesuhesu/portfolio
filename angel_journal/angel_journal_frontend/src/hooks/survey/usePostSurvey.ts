import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postSurveyApi } from '../../api/survey';
import { useModal } from '../../common/hooks/useModal';
import { PostSurveyApiForm } from '../../interface/survey';

export const usePostSurvey = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostSurveyApiForm) => postSurveyApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getSurveyList'],
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '설문 생성/수정 실패.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '설문 생성/수정 실패.',
        type: 'alert',
      });
    },
  });
};
