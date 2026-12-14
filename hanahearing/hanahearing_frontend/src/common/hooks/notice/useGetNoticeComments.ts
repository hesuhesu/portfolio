import { useQuery } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import { getNoticeCommentsApi } from '../../../api/notice';
import { GetNoticesCommentRes } from '../../component/notice/types';
import { jwtInfo } from '../../state';

/** 공지 팝업·상세 등에서 공지 댓글 목록 조회 (본사는 franchiseId 9999) */
export const useGetNoticeComments = (
  noticesId: number,
  franchiseId: number | null,
) => {
  const jwt = useAtomValue(jwtInfo);
  const effectiveFranchiseId =
    jwt?.role === '1' ? 9999 : franchiseId === null ? undefined : franchiseId;

  return useQuery<GetNoticesCommentRes[], Error>({
    queryKey: ['noticeComments', noticesId, effectiveFranchiseId],
    queryFn: async () => {
      const res = await getNoticeCommentsApi(
        noticesId,
        effectiveFranchiseId as number,
      );
      if (res?.data?.code === '0000') {
        return res.data.result ?? [];
      }
      return [];
    },
    enabled: Boolean(noticesId && effectiveFranchiseId != null),
    staleTime: 0,
  });
};
