import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putOwnerAdminSettingsUserConfigAuthWayApi } from '../../api/owner-admin-settings';
import { useModal } from '../../common/hooks/useModal';

export const usePutOwnerAdminSettingsUserConfigAuthWay = (
  depth: number = 2,
) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (authWay: string) =>
      putOwnerAdminSettingsUserConfigAuthWayApi(authWay),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // qc.invalidateQueries({ queryKey: [string] });
        handleModal({
          isOpen: true,
          contents: '인증 방식 설정이 수정되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '인증 방식 설정 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '인증 방식 설정 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
