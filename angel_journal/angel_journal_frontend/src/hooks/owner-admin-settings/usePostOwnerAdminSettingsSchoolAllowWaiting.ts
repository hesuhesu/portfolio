import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postOwnerAdminSettingsSchoolAllowWaitingApi } from '../../api/owner-admin-settings';
import { useModal } from '../../common/hooks/useModal';

export const usePostOwnerAdminSettingsSchoolAllowWaiting = (
  depth: number = 2,
) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (oid: number[]) =>
      postOwnerAdminSettingsSchoolAllowWaitingApi(oid),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getOwnerAdminSettingsSchoolWaiting'],
        });
        handleModal({
          isOpen: true,
          contents: '학교 등록 신청이 승인되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '학교 등록 신청 승인에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '학교 등록 신청 승인에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
