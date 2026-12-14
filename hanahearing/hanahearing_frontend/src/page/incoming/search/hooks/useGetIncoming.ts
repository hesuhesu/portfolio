import { useQuery } from '@tanstack/react-query';
import { GetIncomingApiForm } from '../../interface/management';
import { getIncomingApi } from '../../../../api/incoming/management';

export const useGetIncoming = (data: GetIncomingApiForm) => {
  return useQuery({
    queryKey: ['getIncoming', data],
    queryFn: () => getIncomingApi(data),
    enabled: !!data?.franchiseId,
    select: (data) => data?.data?.result ?? [],
  });
};
