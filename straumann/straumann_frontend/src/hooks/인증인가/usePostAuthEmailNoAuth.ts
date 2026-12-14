import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostAuthEmailNoAuthApiForm } from '../../interfaces/인증인가';
import { postAuthEmailNoAuthApi } from '../../apis/인증인가';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

export const usePostAuthEmailNoAuth = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PostAuthEmailNoAuthApiForm) =>
      postAuthEmailNoAuthApi(data),

    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // qc.invalidateQueries({ queryKey: [''] });
        handleModal({
          isOpen: true,
          contents: '인증 요청되었습니다.',
          type: 'alert',
          depth,
        });
        return;
      }

      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '인증 요청에 실패했습니다.',
        type: 'alert',
        depth,
      });
    },

    onError: () => {
      handleModal({
        isOpen: true,
        contents: '인증 요청에 실패했습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};
