import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteOwnerCommunityQnaOidApi } from '../../api/owner-community';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

export const useDeleteOwnerCommunityQnaOid = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (oid: number) => deleteOwnerCommunityQnaOidApi(oid),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getCommunityQnaList'],
        });
        handleModal({
          isOpen: true,
          contents: 'Q&A가 삭제되었습니다.',
          type: 'alert',
          depth: depth,
          closeAction: () => goToNavigation('community/tab-2', {}, true),
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? 'QnA 단일 삭제에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: 'QnA 단일 삭제에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
