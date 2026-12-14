import { useQuery } from '@tanstack/react-query';
import { getFranchiseStatement } from '../../../../api/franchise/main';

export const useGetFranchiseStatement = () => {
  return useQuery({
    queryKey: ['getFranchiseStatement'],
    queryFn: () => getFranchiseStatement(),
    // enabled: !!userId,
    select: (data) => data?.data?.result ?? [],
  });
};
