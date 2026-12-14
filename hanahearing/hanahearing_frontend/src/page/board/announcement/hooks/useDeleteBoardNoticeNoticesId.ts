import { useMutation } from '@tanstack/react-query';
import { deleteBoardNoticeNoticesIdApi } from '../../../../api/board/announcement';
import { useModal } from '../../../../common/hooks/useModal';

export const useDeleteBoardNoticeNoticesId = () => {
  const { handleModal } = useModal();
  return useMutation({
    mutationFn: (noticesId: number) => deleteBoardNoticeNoticesIdApi(noticesId),
    onSuccess: (res) => {
      if (String(res?.data?.code) === '0000') {
        handleModal({
          isOpen: true,
          title: '게시물 삭제',
          contents: '게시물 삭제에 성공하였습니다.',
          type: 'confirm',
        });
      }
      handleModal({
        isOpen: true,
        title: '게시물 삭제',
        contents: res?.data?.message ?? '게시물 삭제에 실패하였습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '게시물 삭제',
        contents: '게시물 삭제에 실패하였습니다.',
        type: 'error',
      });
    },
  });
};
