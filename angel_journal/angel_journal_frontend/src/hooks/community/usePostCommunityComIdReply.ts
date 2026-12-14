import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postCommunityComIdReplyApi } from '../../api/community';
import { useModal } from '../../common/hooks/useModal';
import { PostCommunityComIdReplyApiForm } from '../../interface/community';

export const usePostCommunityComIdReply = (
  depth: number = 2,
  string: string,
) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (data: PostCommunityComIdReplyApiForm) =>
      postCommunityComIdReplyApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        qc.invalidateQueries({ queryKey: [string] });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '댓글 작성에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '댓글 작성에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
