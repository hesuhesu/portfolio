import { useQuery } from '@tanstack/react-query';
import { getGiftListApi } from '@/api/point';

/** 교환 가능 기프트 목록 */
export function useGetGiftList(activeCode: string | null, enabled = true) {
  return useQuery({
    queryKey: ['giftList', activeCode],
    queryFn: () => getGiftListApi(),
    enabled: !!activeCode && enabled,
  });
}
