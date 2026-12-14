import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putOwnerAdminSettingsSchoolSchoolsSchoolOidApi } from '../../api/owner-admin-settings';
import { useModal } from '../../common/hooks/useModal';
import { PutOwnerAdminSettingsSchoolSchoolsSchoolOidApiForm } from '../../interface/owner-admin-settings';

export const usePutOwnerAdminSettingsSchoolSchoolsSchoolOid = (
  depth: number = 2,
) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (data: PutOwnerAdminSettingsSchoolSchoolsSchoolOidApiForm) =>
      putOwnerAdminSettingsSchoolSchoolsSchoolOidApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getOwnerAdminSettingsSchoolSearch'],
        });
        handleModal({
          isOpen: true,
          contents: '학교가 수정되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '학교 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '학교 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
