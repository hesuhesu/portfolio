import {
  QueryClient,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import { postNoticeCommentApi } from '../../../api/notice';
import {
  GetNoticesCommentRes,
  NoticesCommentData,
} from '../../component/notice/types';
import { useModal } from '../useModal';
import { jwtInfo } from '../../state';
import { noticeCommentAuthorRoleFromJwt } from '../../utils/noticeCommentAuthorLabel';

type PostNoticeCommentVariables = {
  noticesId: number;
  franchiseId: number | null;
  content: string;
};

/** 캐시 row의 commentAuthorData에 넣을 JWT 일부 */
type JwtAuthorSlice = {
  userId: string;
  loginId: string;
  role: string;
};

function mergeNewNoticeIntoCaches(
  queryClient: QueryClient,
  noticesId: number,
  newData: NoticesCommentData,
  jwt: JwtAuthorSlice,
) {
  queryClient.setQueriesData(
    { queryKey: ['noticeComments', noticesId] },
    (old: GetNoticesCommentRes[] | undefined) => {
      if (!old) return old;
      if (
        old.some(
          (r) =>
            r.noticesCommentData?.noticesCommentId === newData.noticesCommentId,
        )
      ) {
        return old;
      }
      const row: GetNoticesCommentRes = {
        noticesCommentData: newData,
        commentAuthorData: {
          userId: Number(jwt.userId),
          loginId: jwt.loginId ?? '',
          role: noticeCommentAuthorRoleFromJwt(jwt.role),
        },
      };
      return [...old, row].sort(
        (a, b) =>
          a.noticesCommentData.noticesCommentId -
          b.noticesCommentData.noticesCommentId,
      );
    },
  );
}

/** 공지 댓글 등록 — 성공 시 캐시에 항목만 병합(전체 리패치 없음) */
export const usePostNoticeComment = () => {
  const jwt = useAtomValue(jwtInfo);
  const { handleModal } = useModal();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      noticesId,
      franchiseId,
      content,
    }: PostNoticeCommentVariables) => {
      const resolvedFranchiseId =
        jwt?.role === '1'
          ? franchiseId != null
            ? Number(franchiseId)
            : 9999
          : franchiseId != null
            ? Number(franchiseId)
            : null;
      if (resolvedFranchiseId == null) {
        throw new Error('가맹점이 선택되지 않았습니다.');
      }
      return postNoticeCommentApi({
        noticesId,
        franchiseId: resolvedFranchiseId,
        content,
      });
    },
    onSuccess: (res, variables) => {
      if (res?.data?.code === '0000') {
        const newData = res.data.result as NoticesCommentData | undefined;
        if (newData?.noticesCommentId != null && jwt) {
          mergeNewNoticeIntoCaches(queryClient, variables.noticesId, newData, {
            userId: jwt.userId,
            loginId: jwt.loginId,
            role: jwt.role,
          });
        }
        handleModal({
          isOpen: true,
          title: '등록 성공',
          contents: '댓글이 등록되었습니다.',
          type: 'confirm',
          depth: 2,
        });
        return;
      }
      handleModal({
        isOpen: true,
        title: '등록 실패',
        contents:
          (res?.data as { message?: string })?.message ??
          '댓글 등록에 실패했습니다.',
        type: 'error',
        depth: 2,
      });
    },
    onError: (err: Error) => {
      handleModal({
        isOpen: true,
        title: '등록 실패',
        contents: err?.message || '댓글 등록에 실패했습니다.',
        type: 'error',
        depth: 2,
      });
    },
  });
};
