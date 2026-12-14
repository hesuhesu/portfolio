import { useQuery } from '@tanstack/react-query';
import { getPointConfigApi } from '@/api/point';

/** 포인트 적립 정책값 — staleTime 10분 (자주 변경 안 됨) */
export function useGetPointConfig() {
  return useQuery({
    queryKey: ['pointConfig'],
    queryFn: () => getPointConfigApi(),
    staleTime: 10 * 60 * 1000,
  });
}
