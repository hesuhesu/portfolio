import { useQuery } from '@tanstack/react-query';
import { getFranchiseApi } from '../../../../api/franchise/main';

export const useGetFranchise = () => {
  return useQuery({
    queryKey: ['getFranchise'],
    queryFn: () => getFranchiseApi(),
    select: (data) => data?.data?.result ?? [],
  });
};
