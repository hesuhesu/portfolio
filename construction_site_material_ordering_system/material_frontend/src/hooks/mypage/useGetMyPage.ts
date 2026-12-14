import { useQuery } from '@tanstack/react-query';
import { getMyPageApi } from '../../api/mypage';

export const useGetMyPage = (options?: { enabled?: boolean }) => {
  return useQuery({
    queryKey: ['getMyPage'],
    queryFn: () => getMyPageApi(),
    enabled: options?.enabled !== false,
    select: (data) => data?.data?.result ?? [],
    meta: { showSpinner: false },
  });
};
