import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteCommunityQnaOidApi } from '../../api/community';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

export const useDeleteCommunityQnaOid = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (oid: number) => deleteCommunityQnaOidApi(oid),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({
          queryKey: ['getCommunityQnaList'],
        });
        handleModal({
          isOpen: true,
          type: 'alert',
          title: 'Q&A 삭제',
          contents: 'Q&A가 삭제되었습니다.',
          depth: depth,
          closeAction: () => goToNavigation('community/tab-2', {}, true),
        });
      } else {
        handleModal({
          isOpen: true,
          type: 'alert',
          title: 'Q&A 삭제',
          contents: res?.data?.message ?? 'Q&A 삭제에 실패했습니다.',
          depth: depth,
        });
      }
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        type: 'alert',
        title: 'Q&A 삭제',
        contents: 'Q&A 삭제에 실패했습니다.',
        depth: depth,
      });
    },
  });
};
