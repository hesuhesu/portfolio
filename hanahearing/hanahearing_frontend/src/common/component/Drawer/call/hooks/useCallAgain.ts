import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { callAgainApi } from '../../../../../api/dashboard/call_history';
import { CALL_POLL_INTERVAL_MS } from '../utils/callEventProcessing';

/** callManager status API를 주기적으로 폴링하는 훅 */
export const useCallAgain = ({
  currentEventId,
  flag,
}: {
  currentEventId: string;
  flag: boolean;
}) => {
  const query = useQuery({
    queryKey: ['callAgain', currentEventId],
    queryFn: () => callAgainApi(currentEventId),
    enabled: !!currentEventId,
    refetchInterval: false, // 자동 폴링 비활성화 (수동 루프 사용)
  });

  useEffect(() => {
    if (!currentEventId) return;
    if (!flag) return;

    let isCancelled = false;

    const fetchLoop = async () => {
      while (!isCancelled) {
        const start = Date.now();
        await query.refetch(); // 이전 fetch 끝날 때까지 기다림
        const elapsed = Date.now() - start;

        // 최소 CALL_POLL_INTERVAL_MS 텀 보장
        await new Promise((resolve) =>
          setTimeout(resolve, Math.max(0, CALL_POLL_INTERVAL_MS - elapsed)),
        );
      }
    };

    fetchLoop();

    return () => {
      isCancelled = true;
    };
  }, [currentEventId, flag]);

  return query;
};
