import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchOwnerAdminSettingsUserMembersMemberOidRestoreApi } from '../../api/owner-admin-settings';
import { useModal } from '../../common/hooks/useModal';

export const usePatchOwnerAdminSettingsUserMembersMemberOidRestore = (
  depth: number = 2,
) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (memberOid: number | null) =>
      patchOwnerAdminSettingsUserMembersMemberOidRestoreApi(memberOid),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // qc.invalidateQueries({ queryKey: [string] });
        handleModal({
          isOpen: true,
          contents: '회원이 복구되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '회원 복구에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '회원 복구에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
