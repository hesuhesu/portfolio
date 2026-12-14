import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postSurveyOidAnswerApi } from '../../api/survey';
import { useModal } from '../../common/hooks/useModal';
import { PostSurveyOidAnswerApiForm } from '../../interface/survey';

export const usePostSurveyOidAnswer = () => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostSurveyOidAnswerApiForm) =>
      postSurveyOidAnswerApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // qc.invalidateQueries({
        //   queryKey: ['getSurveyList'],
        // });
        handleModal({
          isOpen: true,
          contents: '설문 응답이 제출되었습니다.',
          type: 'alert',
          closeAction: () => {
            window.location.reload();
          },
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '설문 응답 실패.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '설문 응답 실패.',
        type: 'alert',
      });
    },
  });
};
