import { useQuery } from '@tanstack/react-query';
import { getSmsScheduledMsgIdApi } from '../../../../api/sms/sms';

export const useGetSmsScheduledMsgId = ({
  msgId,
  franchiseId,
}: {
  msgId: string;
  franchiseId: number | null;
}) => {
  return useQuery({
    queryKey: ['getSmsScheduledMsg', msgId, franchiseId],
    queryFn: () =>
      getSmsScheduledMsgIdApi({ msgId: msgId, franchiseId: franchiseId }),
    enabled: !!msgId && !!franchiseId,
    select: (data) => data?.data?.result ?? [],
  });
};
