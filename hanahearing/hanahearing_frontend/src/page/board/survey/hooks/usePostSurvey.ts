import { useMutation } from '@tanstack/react-query';
import { postSurveyApi } from '../../../../api/board/survey';
import { PostSurveyApiForm } from '../interface';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';
import { useModal } from '../../../../common/hooks/useModal';

export const usePostSurvey = () => {
  const { goToNavigation } = useGoToNavigation();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostSurveyApiForm) => postSurveyApi(data),
    onSuccess: (res) => {
      if (res?.data?.code === '0000') {
        handleModal({
          isOpen: true,
          title: '설문지 등록',
          contents: '설문지 등록에 성공하였습니다',
          type: 'confirm',
          closeAction() {
            goToNavigation(`board/survey/management_hq`, {}, true);
          },
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '설문지 등록 실패',
        contents: res?.data?.message || '알 수 없는 오류가 발생했습니다.',
        type: 'error',
      });
    },
    onError: (error) => {
      handleModal({
        isOpen: true,
        title: '설문지 등록 실패',
        contents: '설문 등록에 실패했습니다!',
        type: 'error',
      });
    },
  });
};
