import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postAuthEmailApi } from '../../apis/인증인가';
import { useModal } from '../../common/hooks/useModal';
import { PostAuthEmailApiForm } from '../../interfaces/인증인가';

export const usePostAuthEmail = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostAuthEmailApiForm) => postAuthEmailApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        handleModal({
          isOpen: true,
          contents: '인증 요청되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '인증 요청에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '인증 요청에 실패하였습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
