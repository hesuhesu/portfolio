import { useQuery } from '@tanstack/react-query';
import { getNotificationListApi } from '../../api/notification';

export const useGetNotificationList = (dummy?: boolean) => {
  return useQuery({
    queryKey: ['getNotificationList'],
    queryFn: () => getNotificationListApi(),
    select: (data) => data?.data?.result ?? [],
    enabled: !dummy,
    refetchInterval: 5000, // ✅ 5초 간격으로 재호출
    refetchIntervalInBackground: true, // ✅ 화면이 포커스를 잃어도 계속 폴링 (선택)
    meta: { showSpinner: false },
  });
};
