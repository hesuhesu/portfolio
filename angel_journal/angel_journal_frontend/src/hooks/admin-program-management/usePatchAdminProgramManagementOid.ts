import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchAdminProgramManagementApi } from '../../api/admin-program-management';
import { useModal } from '../../common/hooks/useModal';
import { PatchAdminProgramManagementApiForm } from '../../interface/admin-program-management';

export const usePatchAdminProgramManagement = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (data: PatchAdminProgramManagementApiForm) =>
      patchAdminProgramManagementApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        resetModal(depth - 1);
        return;
      }
      handleModal({
        isOpen: true,
        contents:
          res?.data?.message ?? '프로그램 관리 정보 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '프로그램 관리 정보 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
