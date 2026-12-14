import { useQuery } from '@tanstack/react-query';
import { postSmsRemainCashApi } from '../../../../api/sms/sms';

export const usePostSmsRemainCash = (franchiseId: number | null) => {
  return useQuery({
    queryKey: ['smsRemainCash', franchiseId],
    queryFn: () => postSmsRemainCashApi(franchiseId),
    enabled: !!franchiseId,
    select: (data) => data?.data?.result,
  });
};
