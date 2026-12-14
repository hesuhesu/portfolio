import { useQuery } from '@tanstack/react-query';
import { getAudiogramDefaultApi } from '@/api/myhearing';

/** 최신 오디오그램 1건 — inspect_dt 최신순 (PC audiogram/default 동일) */
export function useGetAudiogramDefault(activeCode: string | null) {
  return useQuery({
    queryKey: ['audiogramDefault', activeCode, 'v2-aided'],
    queryFn: getAudiogramDefaultApi,
    enabled: !!activeCode,
  });
}
