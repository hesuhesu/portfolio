import { useMutation } from '@tanstack/react-query';
import { AuthCodeUpdateApiForm } from '../../interface/find_password';
import { userAuthCodeUpdateApi } from '../../../../api/login/FindPassword';
import { useModal } from '../../../../common/hooks/useModal';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';

export const useAuthCodeUpdate = () => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (data: AuthCodeUpdateApiForm) => userAuthCodeUpdateApi(data),
    onSuccess: (res) => {
      if (res?.data?.code === '0000') {
        handleModal({
          isOpen: true,
          title: '비밀번호 수정',
          contents: '비밀번호를 수정했습니다!',
          type: 'confirm',
          closeAction: () => {
            goToNavigation('login', {}, true);
          },
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '비밀번호 수정',
        contents: res?.data?.message ?? '비밀번호를 수정했습니다!',
        type: 'error',
        closeAction: () => {
          goToNavigation('login', {}, true);
        },
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '비밀번호 수정',
        contents: '비밀번호를 수정했습니다!',
        type: 'error',
        closeAction: () => {
          goToNavigation('login', {}, true);
        },
      });
    },
  });
};
