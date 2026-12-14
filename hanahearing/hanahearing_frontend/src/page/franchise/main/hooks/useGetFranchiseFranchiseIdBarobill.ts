// hooks/useGetFranchiseDetail.ts
import { useQuery } from '@tanstack/react-query';
import { getFranchiseFranchiseIdBarobillApi } from '../../../../api/franchise/main';

export const useGetFranchiseFranchiseIdBarobill = (
  franchiseId: number | null,
) => {
  return useQuery({
    queryKey: ['getFranchiseFranchiseIdBarobill', franchiseId],
    queryFn: () => getFranchiseFranchiseIdBarobillApi(franchiseId),
    enabled: !!franchiseId,
    select: (data) => data?.data?.result ?? [],
  });
};
