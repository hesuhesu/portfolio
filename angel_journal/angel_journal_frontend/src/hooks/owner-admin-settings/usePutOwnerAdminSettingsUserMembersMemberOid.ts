import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putOwnerAdminSettingsUserMembersMemberOidApi } from '../../api/owner-admin-settings';
import { useModal } from '../../common/hooks/useModal';
import { PutOwnerAdminSettingsUserMembersMemberOidApiForm } from '../../interface/owner-admin-settings';

export const usePutOwnerAdminSettingsUserMembersMemberOid = (
  depth: number = 2,
) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PutOwnerAdminSettingsUserMembersMemberOidApiForm) =>
      putOwnerAdminSettingsUserMembersMemberOidApi({
        ...data,
        password: data?.password ? data?.password : null,
      }),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getOwnerAdminSettingsUserSearch'],
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '회원 정보 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '회원 정보 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
