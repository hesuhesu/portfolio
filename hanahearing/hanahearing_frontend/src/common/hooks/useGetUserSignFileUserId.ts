import { useQuery } from '@tanstack/react-query';
import { getUserSignFileUserIdApi } from '../../api/account/main';

export const useGetUserSignFileUserId = (userId: number) => {
  return useQuery({
    queryKey: ['getUserSignFileUserId', userId],
    queryFn: () => getUserSignFileUserIdApi(userId),
    enabled: !!userId,
    select: (data) => data?.data?.result ?? null,
  });
};
