import { useQuery } from '@tanstack/react-query';
import { getManageAuthTodaySessionListApi } from '../../apis/계정관리';
import { GetManageAuthTodaySessionListApiForm } from '../../interfaces/계정관리';

export const useGetManageAuthTodaySessionList = (
  data?: GetManageAuthTodaySessionListApiForm,
) => {
  return useQuery({
    queryKey: ['getManageAuthTodaySessionList', data],
    queryFn: () => getManageAuthTodaySessionListApi(data),
    enabled: true,
    select: (data) => data?.data?.result ?? [],
  });
};
