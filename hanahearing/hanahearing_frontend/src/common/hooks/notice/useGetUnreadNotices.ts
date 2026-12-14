import { useQuery } from '@tanstack/react-query';
import { getUnreadNoticesApi } from '../../../api/notice';
import { NoticeItem } from '../../component/notice/types';

/**
 * 읽지 않은 공지사항 조회 React Query 훅
 */
export const useGetUnreadNotices = (enabled: boolean = false) => {
  return useQuery<NoticeItem[], Error>({
    queryKey: ['unreadNotices'],
    queryFn: async () => {
      const res = await getUnreadNoticesApi();

      if (res?.data?.code === '0000') {
        return res.data.result || [];
      }

      throw new Error(res?.data?.message || '읽지 않은 공지사항 조회 실패');
    },
    staleTime: 1000 * 60 * 5, // 5분
    gcTime: 1000 * 60 * 10, // 10분
    retry: 2,
    enabled,
  });
};
