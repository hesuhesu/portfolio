import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postOwnerCommunityNoticeApi } from '../../api/owner-community';
import { useModal } from '../../common/hooks/useModal';
import { PostOwnerCommunityNoticeApiForm } from '../../interface/owner-community';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

export const usePostOwnerCommunityNotice = (depth: number = 2) => {
  const qc = useQueryClient();
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (data: PostOwnerCommunityNoticeApiForm) =>
      postOwnerCommunityNoticeApi(data),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000' && res?.status === 200) {
        // qc.invalidateQueries({ queryKey: ['getStudent'] });
        handleModal({
          isOpen: true,
          contents: '공지사항이 등록되었습니다.',
          type: 'alert',
          depth: depth,
          closeAction: () => goToNavigation('community/tab-1', {}, true),
        });
        return;
      }
      handleModal({
        isOpen: true,
        contents: res?.data?.message ?? '공지사항 등록에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
    onError: (err: any) => {
      handleModal({
        isOpen: true,
        contents: '공지사항 등록에 실패했습니다.',
        type: 'alert',
        depth: depth,
      });
    },
  });
};
