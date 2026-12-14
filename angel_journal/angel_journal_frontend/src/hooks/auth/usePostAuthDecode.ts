import { useMutation } from '@tanstack/react-query';
import { postAuthDecodeApi } from '../../api/auth';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import { useModal } from '../../common/hooks/useModal';

export const usePostAuthDecode = (mode: number = 1) => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (text: string) => postAuthDecodeApi(text),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        return;
      }
      // handleModal({
      //   isOpen: true,
      //   contents: res?.data?.message ?? '로그인에 실패했습니다.',
      //   type: 'alert',
      // });
    },
    onError: (err: any) => {
      // handleModal({
      //   isOpen: true,
      //   contents: '로그인에 실패했습니다.',
      //   type: 'alert',
      // });
    },
  });
};
