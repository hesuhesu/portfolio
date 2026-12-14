import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteNoticeCommentApi } from '../../../api/notice';
import { GetNoticesCommentRes } from '../../component/notice/types';
import { useModal } from '../useModal';

/** 공지 댓글 삭제 — depth 2 모달, 목록 캐시에서 제거 */
export const useDeleteNoticeComment = () => {
  const { handleModal } = useModal();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (vars: { noticesId: number; noticesCommentId: number }) =>
      deleteNoticeCommentApi({
        noticesCommentId: vars.noticesCommentId,
      }),
    onSuccess: (res, variables) => {
      if (res?.data?.code === '0000') {
        qc.setQueriesData(
          { queryKey: ['noticeComments', variables.noticesId] },
          (old: GetNoticesCommentRes[] | undefined) =>
            (old ?? []).filter(
              (row) =>
                row.noticesCommentData.noticesCommentId !==
                variables.noticesCommentId,
            ),
        );
        handleModal({
          isOpen: true,
          title: '삭제 성공',
          contents: '삭제가 완료되었습니다.',
          type: 'confirm',
          depth: 2,
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '삭제 실패',
        contents:
          (res?.data as { message?: string })?.message ??
          '댓글 삭제에 실패했습니다.',
        type: 'error',
        depth: 2,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '삭제 실패',
        contents: '댓글 삭제 중 오류가 발생했습니다.',
        type: 'warning',
        depth: 2,
      });
    },
  });
};
