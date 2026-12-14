import { useQuery } from '@tanstack/react-query';
import {
  getOwnerAdminSettingsSchoolSchoolOidApi,
  getOwnerAdminSettingsUserRealCount,
} from '../../api/owner-admin-settings';

export const useGetOwnerAdminSettingsUserRealCount = () => {
  return useQuery({
    queryKey: ['getOwnerAdminSettingsUserRealCount'],
    queryFn: () => getOwnerAdminSettingsUserRealCount(),
    enabled: false,
    select: (data) => data?.data?.result ?? 0,
  });
};
