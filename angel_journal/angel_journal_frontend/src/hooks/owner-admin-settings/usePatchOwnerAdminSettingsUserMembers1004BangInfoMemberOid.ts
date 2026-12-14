import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  patchOwnerAdminSettingsUserMembers1004BangInfoMemberOidApi,
  putOwnerAdminSettingsUserMembersMemberOidApi,
} from '../../api/owner-admin-settings';
import { useModal } from '../../common/hooks/useModal';
import {
  PatchOwnerAdminSettingsUserMembers1004BangInfoMemberOidApiForm,
  PutOwnerAdminSettingsUserMembersMemberOidApiForm,
} from '../../interface/owner-admin-settings';

export const usePatchOwnerAdminSettingsUserMembers1004BangInfoMemberOid = (
  depth: number = 2,
) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (
      data: PatchOwnerAdminSettingsUserMembers1004BangInfoMemberOidApiForm,
    ) => patchOwnerAdminSettingsUserMembers1004BangInfoMemberOidApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getOwnerAdminSettingsUserSearch'],
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '암호 변경에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '암호 변경에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
