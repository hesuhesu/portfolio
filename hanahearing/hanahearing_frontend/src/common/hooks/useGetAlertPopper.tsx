// useGetAlertPopper.ts
import { useQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { getAlertPopperApi } from '../../api/common/alert';

export const useGetAlertPopper = ({
  num,
  enabled,
  userId,
}: {
  num: number;
  enabled: boolean;
  userId: string | number | undefined;
}) => {
  const query = useQuery({
    queryKey: ['getAlertPopper', userId],
    queryFn: () => getAlertPopperApi(num),
    enabled,
    refetchInterval: 30000,
    select: (data) => data?.data?.result ?? [],
  });

  return query;
};
