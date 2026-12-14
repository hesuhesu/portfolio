import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchManagePasswordApi } from '../../apis/비밀번호관리';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import { useModal } from '../../common/hooks/useModal';
import { PatchManagePasswordApiForm } from '../../interfaces/비밀번호관리';

export const usePatchManagePassword = (depth: number = 5) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PatchManagePasswordApiForm) =>
      patchManagePasswordApi(data),

    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // qc.invalidateQueries({ queryKey: [''] });
        return;
      }

      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '비밀번호 변경에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },

    onError: () => {
      handleModal({
        isOpen: true,
        contents: '비밀번호 변경에 실패하였습니다.',
        type: 'alert',
        depth,
      });
    },
  });
};
