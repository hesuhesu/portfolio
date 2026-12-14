import { useQuery } from '@tanstack/react-query';
import { getOwnerAdminSettingsSchoolSchoolOidApi } from '../../api/owner-admin-settings';

export const useGetOwnerAdminSettingsSchoolSchoolOid = (
  schoolOid: number | null,
) => {
  return useQuery({
    queryKey: ['getOwnerAdminSettingsSchoolSchoolOid', schoolOid],
    queryFn: () => getOwnerAdminSettingsSchoolSchoolOidApi(schoolOid),
    select: (data) => data?.data?.result ?? [],
  });
};
