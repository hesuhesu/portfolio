import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostManagePasswordRefreshApiForm } from '../../interfaces/비밀번호관리';
import { postManagePasswordRefreshApi } from '../../apis/비밀번호관리';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

export const usePostManagePasswordRefresh = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PostManagePasswordRefreshApiForm) =>
      postManagePasswordRefreshApi(data),

    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // qc.invalidateQueries({ queryKey: [''] });
        // handleModal({
        //   isOpen: true,
        //   contents: '비밀번호 재설정이 완료되었습니다.',
        //   type: 'alert',
        //   depth,
        // });
        return;
      }

      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '비밀번호 재설정에 실패했습니다.',
        type: 'alert',
        depth,
      });
    },

    onError: () => {
      handleModal({
        isOpen: true,
        contents: '비밀번호 재설정에 실패했습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};
