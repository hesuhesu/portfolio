import { useMutation } from '@tanstack/react-query';
import { postEmailVerificationCodeApi } from '../../api/email-verification';
import { useModal } from '../../common/hooks/useModal';

export const usePostEmailVerificationCode = () => {
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (email: string) => postEmailVerificationCodeApi(email),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        handleModal({
          isOpen: true,
          contents: '이메일로 인증번호를 보냈습니다.',
          type: 'alert',
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '이메일 인증 코드 요청에 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '이메일 인증 코드 요청에 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
