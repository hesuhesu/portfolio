import { useQuery } from '@tanstack/react-query';
import { getFranchiseFranchiseIdSttKeyApi } from '../../../../api/franchise/main';

export const useGetFranchiseFranchiseIdSttKey = (
  franchiseId: number | null,
) => {
  return useQuery({
    queryKey: ['getFranchiseFranchiseIdSttKey', franchiseId],
    queryFn: () => getFranchiseFranchiseIdSttKeyApi(franchiseId),
    enabled: !!franchiseId,
    select: (data) => data?.data?.result ?? null,
  });
};
