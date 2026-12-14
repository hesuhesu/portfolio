import { useQuery } from '@tanstack/react-query';
import { getSmsScheduledApi } from '../../../../api/sms/sms';
import { GetSmsScheduledApiForm } from '../../interface';

export const useGetSmsScheduled = (data: GetSmsScheduledApiForm) => {
  return useQuery({
    queryKey: ['getSmsScheduled', data],
    queryFn: () => getSmsScheduledApi(data),
    enabled: !!data?.franchiseId,
    select: (data) => data?.data?.result ?? [],
  });
};
