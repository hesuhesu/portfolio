import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postCommunityQnaApi } from '../../api/community';
import { useModal } from '../../common/hooks/useModal';
import { PostCommunityQnaApiForm } from '../../interface/community';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

export const usePostCommunityQna = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (data: PostCommunityQnaApiForm) => postCommunityQnaApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // qc.invalidateQueries({ queryKey: ['getStudent'] });
        handleModal({
          isOpen: true,
          contents: 'Q&A가 성공적으로 등록되었습니다.',
          type: 'alert',
          depth: depth,
          closeAction: () => goToNavigation('community/tab-2', {}, true),
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? 'Q&A 작성에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: 'Q&A 작성에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
