import { useMutation } from '@tanstack/react-query';
import { postAuthSignUpApi } from '../../api/auth';
import { useModal } from '../../common/hooks/useModal';
import { PostAuthSignUpApiForm } from '../../interface/auth';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

export const usePostAuthSignUp = () => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (data: PostAuthSignUpApiForm) => postAuthSignUpApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        handleModal({
          isOpen: true,
          contents:
            '사용자 등록이 완료되었습니다.\n로그인 후 천사일지를 이용하실 수 있습니다.',
          type: 'alert',
          closeAction: () => goToNavigation('login', {}, false),
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '작성 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '작성 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
