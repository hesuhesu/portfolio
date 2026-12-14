import { useMutation } from '@tanstack/react-query';
import { postNoticeReadApi } from '../../../api/notice';

/**
 * 공지사항 읽음 처리 React Query 훅
 */
export const useMarkNoticeAsRead = () => {
  return useMutation({
    mutationFn: async (noticesId: number) => {
      const res = await postNoticeReadApi(noticesId);

      if (res?.data?.code === '0000') {
        return res.data.result;
      }

      throw new Error(res?.data?.message || '공지사항 읽음 처리 실패');
    },
    retry: 2,
  });
};
