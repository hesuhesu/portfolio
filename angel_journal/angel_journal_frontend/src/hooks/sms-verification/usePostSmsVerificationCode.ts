import { useMutation } from '@tanstack/react-query';
import { postSmsVerificationCodeApi } from '../../api/sms-verification';
import { useModal } from '../../common/hooks/useModal';

export const usePostSmsVerificationCode = () => {
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (phoneNumber: string) =>
      postSmsVerificationCodeApi(phoneNumber),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        handleModal({
          isOpen: true,
          contents: '휴대전화로 인증번호를 보냈습니다.',
          type: 'alert',
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? 'SMS 인증 코드 요청에 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: 'SMS 인증 코드 요청에 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
