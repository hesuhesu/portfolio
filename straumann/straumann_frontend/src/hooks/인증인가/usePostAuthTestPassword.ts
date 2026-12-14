import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postAuthTestPasswordApi } from '../../apis/인증인가';
import { useModal } from '../../common/hooks/useModal';

export const usePostAuthTestPassword = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: () => postAuthTestPasswordApi(),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        handleModal({
          isOpen: true,
          contents: '해싱 완료',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: '해싱 실패',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '해싱 실패',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
