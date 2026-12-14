// hooks/useGetFranchiseDetail.ts
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getFranchiseFranchiseIdApi } from '../../../../api/franchise/main';

export const useGetFranchiseFranchiseId = (
  franchiseId: number,
  options = {},
) => {
  return useQuery({
    queryKey: ['getFranchiseFranchiseId', franchiseId],
    queryFn: () => getFranchiseFranchiseIdApi(franchiseId),
    ...options,
    enabled: franchiseId !== null && franchiseId !== undefined,
    select: (data) => data?.data?.result ?? [],
  });
};
