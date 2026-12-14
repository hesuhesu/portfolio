import { useQuery } from '@tanstack/react-query';
import { getOwnerAdminSettingsSchoolWaitingApi } from '../../api/owner-admin-settings';

export const useGetOwnerAdminSettingsSchoolWaiting = (keyword: string) => {
  return useQuery({
    queryKey: ['getOwnerAdminSettingsSchoolWaiting', keyword],
    queryFn: () => getOwnerAdminSettingsSchoolWaitingApi(keyword),
    select: (data) => data?.data?.result ?? [],
  });
};
