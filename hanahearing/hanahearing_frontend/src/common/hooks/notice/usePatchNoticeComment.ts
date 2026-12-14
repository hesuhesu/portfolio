import { useMutation, useQueryClient } from '@tanstack/react-query';
import { patchNoticeCommentApi } from '../../../api/notice';
import {
  GetNoticesCommentRes,
  NoticesCommentData,
} from '../../component/notice/types';
import { useModal } from '../useModal';

/** 공지 댓글 수정 — depth 2 모달, 목록 캐시 병합 */
export const usePatchNoticeComment = () => {
  const { handleModal } = useModal();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (vars: {
      noticesId: number;
      noticesCommentId: number;
      content: string;
    }) =>
      patchNoticeCommentApi({
        noticesCommentId: vars.noticesCommentId,
        content: vars.content,
      }),
    onSuccess: (res, variables) => {
      if (res?.data?.code === '0000') {
        const updated = res.data.result as NoticesCommentData | undefined;
        if (updated?.noticesCommentId != null) {
          qc.setQueriesData(
            { queryKey: ['noticeComments', variables.noticesId] },
            (old: GetNoticesCommentRes[] | undefined) => {
              if (!old) return old;
              return old.map((row) =>
                row.noticesCommentData.noticesCommentId ===
                variables.noticesCommentId
                  ? { ...row, noticesCommentData: updated }
                  : row,
              );
            },
          );
        }
        handleModal({
          isOpen: true,
          title: '수정 성공',
          contents: '댓글 수정이 완료되었습니다.',
          type: 'confirm',
          depth: 2,
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '수정 실패',
        contents:
          (res?.data as { message?: string })?.message ??
          '댓글 수정에 실패했습니다.',
        type: 'error',
        depth: 2,
      });
    },
    onError: () => {
      handleModal({
        isOpen: true,
        title: '수정 실패',
        contents: '댓글 수정에 실패했습니다.',
        type: 'error',
        depth: 2,
      });
    },
  });
};
