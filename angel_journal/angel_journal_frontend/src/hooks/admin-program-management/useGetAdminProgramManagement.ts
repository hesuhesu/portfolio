import { useQuery } from '@tanstack/react-query';
import { getAdminProgramManagementApi } from '../../api/admin-program-management';

export const useGetAdminProgramManagement = (schoolOid: number | null) => {
  return useQuery({
    queryKey: ['getAdminProgramManagement', schoolOid],
    queryFn: () => getAdminProgramManagementApi(schoolOid),
    enabled: !!schoolOid,
    select: (data) => data?.data?.result ?? [],
  });
};
