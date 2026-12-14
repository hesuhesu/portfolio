import { useQuery } from '@tanstack/react-query';
import { getFranchiseFranchiseIdAligoApi } from '../../../../api/franchise/main';

export const useGetFranchiseFranchiseIdAligo = (franchiseId: number | null) => {
  return useQuery({
    queryKey: ['getFranchiseFranchiseIdAligo', franchiseId],
    queryFn: () => getFranchiseFranchiseIdAligoApi(franchiseId),
    enabled: !!franchiseId,
    select: (data) => data?.data?.result ?? [],
  });
};
