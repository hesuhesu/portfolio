import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteOwnerAdminSettingsUserMembersApi } from '../../api/owner-admin-settings';
import { useModal } from '../../common/hooks/useModal';

export const useDeleteOwnerAdminSettingsUserMembers = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (memberOids: number[]) =>
      deleteOwnerAdminSettingsUserMembersApi(memberOids),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: ['getOwnerAdminSettingsUserSearch'] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '회원 다중 삭제에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '회원 다중 삭제에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
