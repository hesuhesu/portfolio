import { useMutation } from '@tanstack/react-query';
import { postEmailVerificationApi } from '../../api/email-verification';
import { useModal } from '../../common/hooks/useModal';

export const usePostEmailVerification = () => {
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: ({ email, code }: { email: string; code: string }) =>
      postEmailVerificationApi({ email, code }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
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
