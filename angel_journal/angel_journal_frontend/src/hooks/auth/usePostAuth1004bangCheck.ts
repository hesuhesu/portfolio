import { useMutation } from '@tanstack/react-query';
import { postAuth1004bangCheckApi } from '../../api/auth';
import { useModal } from '../../common/hooks/useModal';

export const usePostAuth1004bangCheck = () => {
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: ({ id, password }: { id: string; password: string }) =>
      postAuth1004bangCheckApi({ id: id, password: password }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) return;
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '천사방 계정 인증 실패했습니다.',
        type: 'alert',
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '천사방 계정 인증 실패했습니다.',
        type: 'alert',
      });
    },
  });
};
