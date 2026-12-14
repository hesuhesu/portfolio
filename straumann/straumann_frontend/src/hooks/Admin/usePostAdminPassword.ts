import { useMutation } from '@tanstack/react-query';
import { postAdminPasswordApi } from '../../apis/Admin';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import { PostAdminPasswordApiForm } from '../../interfaces/Admin';

export const usePostAdminPassword = (depth: number = 5) => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data: PostAdminPasswordApiForm) => postAdminPasswordApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        handleModal({
          isOpen: true,
          contents: '비밀번호가 성공적으로 변경되었습니다.',
          type: 'alert',
          depth,
          closeAction: () => goToNavigation('login', {}, false),
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '비밀번호 변경에 실패했습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        contents: '비밀번호 변경에 실패했습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};
