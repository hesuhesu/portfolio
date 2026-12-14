import { useMutation } from '@tanstack/react-query';
import { postSmsVerificationApi } from '../../api/sms-verification';
import { useModal } from '../../common/hooks/useModal';

export const usePostSmsVerification = () => {
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: ({
      phoneNumber,
      code,
    }: {
      phoneNumber: string;
      code: string;
    }) => postSmsVerificationApi({ phoneNumber, code }),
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
