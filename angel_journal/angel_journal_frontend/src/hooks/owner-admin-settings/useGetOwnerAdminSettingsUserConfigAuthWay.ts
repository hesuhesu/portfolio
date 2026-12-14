import { useQuery } from '@tanstack/react-query';
import { getOwnerAdminSettingsUserConfigAuthWayApi } from '../../api/owner-admin-settings';

export const useGetOwnerAdminSettingsUserConfigAuthWay = () => {
  return useQuery({
    queryKey: ['getOwnerAdminSettingsUserConfigAuthWay'],
    queryFn: () => getOwnerAdminSettingsUserConfigAuthWayApi(),
    // enabled: !!data?.schoolOid && !!data?.schoolSub,
    select: (data) => data?.data?.result ?? [],
  });
};
