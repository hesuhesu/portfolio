import { useQuery } from '@tanstack/react-query';
import { getMyHearingWarrantyDetailApi } from '@/api/myhearing';

/** 보증 관리 상세 — 보청기 1건 + 수리 / AS 이력 */
export function useGetMyHearingWarrantyDetail(
  activeCode: string | null,
  customerHearingAidId: number | null,
) {
  return useQuery({
    queryKey: ['myHearingWarrantyDetail', activeCode, customerHearingAidId],
    queryFn: () => getMyHearingWarrantyDetailApi(customerHearingAidId as number),
    enabled: !!activeCode && customerHearingAidId != null,
  });
}
