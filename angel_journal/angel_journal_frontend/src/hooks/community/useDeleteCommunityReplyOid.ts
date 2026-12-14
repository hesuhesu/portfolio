import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteCommunityReplyOidApi } from '../../api/community';
import { useModal } from '../../common/hooks/useModal';

export const useDeleteCommunityReplyOid = (
  depth: number = 2,
  string: string,
) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (oid: number) => deleteCommunityReplyOidApi(oid),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: [string] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '댓글 삭제에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '댓글 삭제에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
