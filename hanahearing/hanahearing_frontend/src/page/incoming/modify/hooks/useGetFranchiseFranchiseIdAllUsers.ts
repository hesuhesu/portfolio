import { useQuery } from '@tanstack/react-query';
import { getFranchiseFranchiseIdAllUsersApi } from '../../../../api/franchise/main';

export const useGetFranchiseFranchiseIdAllUsers = (franchiseId: number) => {
  return useQuery({
    queryKey: ['getFranchiseFranchiseIdAllUsers', franchiseId],
    queryFn: () => getFranchiseFranchiseIdAllUsersApi(franchiseId),
    select: (data) => data?.data?.result ?? [],
  });
};
