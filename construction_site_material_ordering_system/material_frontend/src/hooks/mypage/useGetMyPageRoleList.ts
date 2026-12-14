import { useQuery } from '@tanstack/react-query';
import { getMyPageRoleListApi } from '../../api/mypage';

export const useGetMyPageRoleList = () => {
  return useQuery({
    queryKey: ['getMyPageRoleList'],
    queryFn: () => getMyPageRoleListApi(),
    select: (data) => data?.data?.result ?? [],
    meta: { showSpinner: false },
  });
};
