import { useQuery } from '@tanstack/react-query';
import { getOwnerAdminSettingsUserMembersMemberOidLoginHistoryApi } from '../../api/owner-admin-settings';

export const useGetOwnerAdminSettingsUserMembersMemberOidLoginHistory = (
  memberOid: number | null,
) => {
  return useQuery({
    queryKey: [
      'getOwnerAdminSettingsUserMembersMemberOidLoginHistory',
      memberOid,
    ],
    queryFn: () =>
      getOwnerAdminSettingsUserMembersMemberOidLoginHistoryApi(memberOid),
    enabled: !!memberOid,
    select: (data) => data?.data?.result ?? [],
  });
};
