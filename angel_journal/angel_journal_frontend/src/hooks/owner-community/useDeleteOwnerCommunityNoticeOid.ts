import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteOwnerCommunityNoticeOidApi } from '../../api/owner-community';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';
import { useModal } from '../../common/hooks/useModal';

export const useDeleteOwnerCommunityNoticeOid = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (oid: number) => deleteOwnerCommunityNoticeOidApi(oid),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        handleModal({
          isOpen: true,
          contents: '공지사항이 삭제되었습니다.',
          type: 'alert',
          depth: depth,
          closeAction: () => goToNavigation('community/tab-1', {}, true),
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '공지사항 단일 삭제에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '공지사항 단일 삭제에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
