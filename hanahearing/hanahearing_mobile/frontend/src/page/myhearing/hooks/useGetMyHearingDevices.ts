import { useQuery } from '@tanstack/react-query';
import { getMyHearingDevicesApi } from '@/api/myhearing';

/** 내 보청기 탭 — 보청기 카드·급여 현황 */
export function useGetMyHearingDevices(activeCode: string | null) {
  return useQuery({
    queryKey: ['myHearingDevices', activeCode],
    queryFn: getMyHearingDevicesApi,
    enabled: !!activeCode,
  });
}
