import { useMutation } from '@tanstack/react-query';
import { putSurveySurveyIdApi } from '../../../../api/board/survey';
import { PutSurveySurveyIdApiForm } from '../interface';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { useModal } from '../../../../common/hooks/useModal';

export const usePutSurveySurveyId = () => {
  const { goToNavigation } = useGoToNavigation();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PutSurveySurveyIdApiForm) => putSurveySurveyIdApi(data),
    onSuccess: (res) => {
      if (res?.data?.code === '0000') {
        handleModal({
          isOpen: true,
          title: '설문지 수정',
          contents: '설문지 수정에 성공하였습니다.',
          type: 'confirm',
          closeAction() {
            goToNavigation(`board/survey/management_hq`, {}, true);
          },
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '설문지 수정 실패',
        contents: res?.data?.message || '알 수 없는 오류가 발생했습니다.',
        type: 'error',
      });
    },
    onError: (error) => {
      handleModal({
        isOpen: true,
        title: '설문지 수정 실패',
        contents: '설문 수정에 실패했습니다!',
        type: 'error',
      });
    },
  });
};
