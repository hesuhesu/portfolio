import { useQuery } from '@tanstack/react-query';
import { getFranchiseUserIdFranchiseApi } from '../../../../api/franchise/main';

export const useGetFranchiseUserIdFranchise = (userId: number) => {
  return useQuery({
    queryKey: ['getFranchiseUserIdFranchise', userId],
    queryFn: () => getFranchiseUserIdFranchiseApi(userId),
    enabled: !!userId,
    select: (data) => data?.data?.result ?? [],
  });
};
