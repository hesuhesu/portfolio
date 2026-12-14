import { useQuery } from '@tanstack/react-query';
import { getSmsScheduledFormApi } from '../../../../api/sms/sms';

export const useGetSmsScheduledForm = ({
  franchiseId,
  type,
}: {
  franchiseId: number | null;
  type: string;
}) => {
  return useQuery({
    queryKey: ['getSmsScheduledForm', franchiseId, type],
    queryFn: () =>
      getSmsScheduledFormApi({
        franchiseId: franchiseId,
        type: type,
      }),
    enabled: !!franchiseId,
    select: (data) => data?.data?.result ?? [],
  });
};
