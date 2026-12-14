import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postAdminMemberTransferAdminApi } from '../../api/admin-member-using-list';
import { useModal } from '../../common/hooks/useModal';
import { PostAdminMemberTransferAdminApiForm } from '../../interface/admin-member-using-list';

export const usePostAdminMemberTransferAdmin = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostAdminMemberTransferAdminApiForm) =>
      postAdminMemberTransferAdminApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getAdminMemberUsingList'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '관리자 권한 양도하기 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '관리자 권한 양도하기 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
