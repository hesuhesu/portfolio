import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postOwnerAdminSettingsUerApprove } from '../../api/owner-admin-settings';
import { useModal } from '../../common/hooks/useModal';

export const usePostOwnerAdminSettingsUserApprove = (depth: number = 1) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (data: { memberOid: number; schoolOid: number }) =>
      postOwnerAdminSettingsUerApprove(data.memberOid, data.schoolOid),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // tab7 회원 목록(useGetOwnerAdminSettingsUserSearch) 갱신
        qc.invalidateQueries({
          queryKey: ['getOwnerAdminSettingsUserSearch'],
        });
        // tab11 학교 목록 등 승인 대기 학교 검색 갱신
        qc.invalidateQueries({
          queryKey: ['getOwnerAdminSettingsSchoolSearch'],
        });
        handleModal({
          isOpen: true,
          contents: '승인 처리되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '승인 처리에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '승인 처리에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
