import { useMutation } from '@tanstack/react-query';
import { postAdminVerifyApi } from '../../apis/Admin';
import { useModal } from '../../common/hooks/useModal';
import { PostAdminVerifyApiForm } from '../../interfaces/Admin';

export const usePostAdminVerify = (depth: number = 5) => {
  const { handleModal } = useModal();

  return useMutation({
    mutationFn: (data: PostAdminVerifyApiForm) => postAdminVerifyApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '관리자 인증에 실패했습니다.',
        type: 'alert',
        depth,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        contents: '관리자 인증에 실패했습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};
