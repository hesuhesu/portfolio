import { useQuery } from '@tanstack/react-query';
import { getMyGiftCouponsApi } from '@/api/point';

/** 내 쿠폰함 */
export function useGetMyGiftCoupons(activeCode: string | null, enabled = true) {
  return useQuery({
    queryKey: ['myGiftCoupons', activeCode],
    queryFn: () => getMyGiftCouponsApi(),
    enabled: !!activeCode && enabled,
  });
}
