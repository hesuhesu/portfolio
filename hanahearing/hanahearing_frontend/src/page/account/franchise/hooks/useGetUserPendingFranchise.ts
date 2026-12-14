import { useQuery } from '@tanstack/react-query';
import { getUserPendingFranchiseApi } from '../../../../api/account/main';
import { GetUserPendingFranchiseApiForm } from '../../interface/franchise';

export const useGetUserPendingFranchise = (
  data: GetUserPendingFranchiseApiForm,
) => {
  return useQuery({
    queryKey: ['getUserPendingFranchise', data],
    queryFn: () => getUserPendingFranchiseApi(data),
    enabled: !!data.franchiseId,
    select: (data) => data?.data?.result ?? [],
  });
};
