import { useQuery } from '@tanstack/react-query';
import { getSystemSettingApi } from '../../../../api/setup/main';

export const useGetSystemSetting = () => {
  return useQuery({
    queryKey: ['getSystemSetting'],
    queryFn: () => getSystemSettingApi(),
    select: (data) => data?.data?.result ?? [],
  });
};
