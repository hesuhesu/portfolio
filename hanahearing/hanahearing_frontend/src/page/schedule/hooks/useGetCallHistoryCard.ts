import { useQuery } from '@tanstack/react-query';
import { getCallHistoryCardApi } from '../../../api/dashboard/call_history';

export const useGetCallHistoryCard = ({
  franchiseId,
  date,
  tab,
}: {
  franchiseId: number | null;
  date: string;
  tab: string;
}) => {
  return useQuery({
    queryKey: ['getCallHistoryCard', franchiseId, date],
    queryFn: () =>
      getCallHistoryCardApi({ franchiseId: franchiseId, date: date }),
    enabled: !!franchiseId && !!date && (tab === '6' || tab === '0'),
    select: (res) => res?.data?.result ?? [],
  });
};
