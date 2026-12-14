import { useQuery } from '@tanstack/react-query';
import { getPointHistoryApi } from '@/api/point';

/** 포인트 이력 목록 */
export function useGetPointHistory(
  activeCode: string | null,
  pageNo = 0,
  enabled = true,
) {
  return useQuery({
    queryKey: ['pointHistory', activeCode, pageNo],
    queryFn: () => getPointHistoryApi({ pageNo, limit: 20 }),
    enabled: !!activeCode && enabled,
  });
}
