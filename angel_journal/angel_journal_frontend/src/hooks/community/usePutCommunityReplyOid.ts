import { useMutation, useQueryClient } from '@tanstack/react-query';
import { putCommunityReplyOidApi } from '../../api/community';
import { useModal } from '../../common/hooks/useModal';
import { PutCommunityReplyOidApiForm } from '../../interface/community';

export const usePutCommunityReplyOid = (depth: number = 2, string: string) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PutCommunityReplyOidApiForm) =>
      putCommunityReplyOidApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: [string] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '댓글 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '댓글 수정에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
