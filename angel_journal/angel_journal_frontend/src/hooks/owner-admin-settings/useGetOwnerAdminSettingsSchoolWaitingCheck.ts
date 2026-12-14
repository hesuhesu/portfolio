import { useQuery } from '@tanstack/react-query';
import { getOwnerAdminSettingsSchoolWaitingCheckApi } from '../../api/owner-admin-settings';

export const useGetOwnerAdminSettingsSchoolWaitingCheck = () => {
  return useQuery({
    queryKey: ['getOwnerAdminSettingsSchoolWaitingCheck'],
    queryFn: () => getOwnerAdminSettingsSchoolWaitingCheckApi(),
    enabled: false,
    select: (data) => data?.data?.result ?? false,
    meta: {
      showSpinner: false,
    },
  });
};
