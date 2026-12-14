import { useQuery } from '@tanstack/react-query';
import { getBoardNoticeNoticesIdApi } from '../../../../api/board/announcement';
import { DefaultResType } from '../../../../common/types/response';
import { GetBoardNoticeNoticesIdForm } from '../interface';

/** GET notice 상세 응답 본문 — code·message만 사용 */
type NoticeDetailBody = {
  code?: string;
  message?: string;
  result?: GetBoardNoticeNoticesIdForm;
};

function ensureNoticeDetailResponse(
  res: DefaultResType<GetBoardNoticeNoticesIdForm> | undefined,
): DefaultResType<GetBoardNoticeNoticesIdForm> {
  if (res?.data == null) {
    throw new Error('공지사항을 불러오지 못했습니다.');
  }
  const body = res.data as NoticeDetailBody;
  if (body.code !== '0000') {
    const msg =
      typeof body.message === 'string' && body.message.trim() !== ''
        ? body.message.trim()
        : '공지사항을 불러오지 못했습니다.';
    throw new Error(msg);
  }
  return res;
}

export const useGetBoardNoticeNoticesId = (noticesId: number) => {
  return useQuery({
    queryKey: ['getBoardNoticeNoticesId', noticesId],
    queryFn: async () => {
      const res = await getBoardNoticeNoticesIdApi(noticesId);
      return ensureNoticeDetailResponse(res);
    },
    enabled: !!noticesId,
    select: (data) => {
      const result = (data?.data as NoticeDetailBody | undefined)?.result;
      if (result == null) {
        throw new Error('공지사항을 불러오지 못했습니다.');
      }
      return result;
    },
  });
};
