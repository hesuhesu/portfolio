import { useMutation } from '@tanstack/react-query';
import { postAuthIdCheckApi } from '../../api/auth';
import { useModal } from '../../common/hooks/useModal';

export const usePostAuthIdCheck = () => {
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (memberId: string) => postAuthIdCheckApi(memberId),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        handleModal({
          isOpen: true,
          contents: '중복 체크 완료되었습니다.',
          type: 'alert',
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '중복 체크 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '중복 체크 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
