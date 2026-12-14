import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postOwnerAdminSettingsSchoolDenyWaitingApi } from '../../api/owner-admin-settings';
import { useModal } from '../../common/hooks/useModal';

export const usePostOwnerAdminSettingsSchoolDenyWaiting = (
  depth: number = 2,
) => {
  const qc = useQueryClient();
  const { handleModal, resetModal } = useModal();
  return useMutation({
    mutationFn: (oid: number[]) =>
      postOwnerAdminSettingsSchoolDenyWaitingApi(oid),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getOwnerAdminSettingsSchoolWaiting'],
        });
        handleModal({
          isOpen: true,
          contents: '학교 등록 신청이 거부되었습니다.',
          type: 'alert',
          depth: depth,
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '학교 등록 신청 거부에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '학교 등록 신청 거부에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
