import { useMutation } from '@tanstack/react-query';
import { useModal } from '../../../../common/hooks/useModal';
import { putBoardNoticeNoticesIdApi } from '../../../../api/board/announcement';
import useGoToNavigation from '../../../../common/hooks/useGoNavigation';

export const usePutBoardNoticeNoticesId = () => {
  const { handleModal } = useModal();
  const { goToNavigation } = useGoToNavigation();
  return useMutation({
    mutationFn: (variables: { id: number; data: any }) =>
      putBoardNoticeNoticesIdApi(variables.id, variables.data),

    onSuccess: (res) => {
      if (res?.data?.code === '0000') {
        handleModal({
          isOpen: true,
          title: '수정 성공',
          contents: '공지사항에 게시물 수정이 완료되었습니다.',
          type: 'confirm',
          closeAction: () => {
            goToNavigation(
              `board/announcement/detail/${res.data.result}`,
              {},
              false,
            );
          },
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '수정 실패',
        contents:
          res?.data?.message ?? '공지사항에 게시물 수정을 실패했습니다.',
        type: 'error',
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '수정 실패',
        contents: '공지사항에 게시물 수정을 실패했습니다.',
        type: 'error',
      });
    },
  });
};
