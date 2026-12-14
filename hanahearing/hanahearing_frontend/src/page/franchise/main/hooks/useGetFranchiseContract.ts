// hooks/useGetFranchiseDetail.ts
import { useQuery } from '@tanstack/react-query';
import { getFranchiseContractApi } from '../../../../api/franchise/main';

export const useGetFranchiseContract = () => {
  return useQuery({
    queryKey: ['getFranchiseContract'],
    queryFn: () => getFranchiseContractApi(),
    select: (data) => data?.data?.result ?? [],
  });
};
