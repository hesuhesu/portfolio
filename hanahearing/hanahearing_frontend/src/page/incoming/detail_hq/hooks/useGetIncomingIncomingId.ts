import { useQuery } from '@tanstack/react-query';
import { getIncomingIncomingIdApi } from '../../../../api/incoming/management';

export const useGetIncomingIncomingId = (incomingId: number) => {
  return useQuery({
    queryKey: ['getIncomingIncomingId', incomingId],
    queryFn: () => getIncomingIncomingIdApi(incomingId),
    select: (data) => data?.data?.result ?? [],
  });
};
