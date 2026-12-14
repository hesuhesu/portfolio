import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postAdminHealthMethodApi } from '../../api/admin-health-method';
import { useModal } from '../../common/hooks/useModal';
import { PostAdminHealthMethodApiForm } from '../../interface/admin-health-method';

export const usePostAdminHealthMethod = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (data: PostAdminHealthMethodApiForm) =>
      postAdminHealthMethodApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getAdminHealthMethod'],
        });
        resetModal(depth - 1);
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '건강관리 쪽지 등록에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '건강관리 쪽지 등록에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
