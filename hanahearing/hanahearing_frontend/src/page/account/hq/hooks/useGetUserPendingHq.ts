import { useQuery } from '@tanstack/react-query';
import { getUserPendingHqApi } from '../../../../api/account/main';
import { GetUserPendingHqApiForm } from '../../interface/hq';

export const useGetUserPendingHq = (data: GetUserPendingHqApiForm) => {
  return useQuery({
    queryKey: ['getUserPendingHq', data],
    queryFn: () => getUserPendingHqApi(data),
    select: (data) => data?.data?.result ?? [],
  });
};
