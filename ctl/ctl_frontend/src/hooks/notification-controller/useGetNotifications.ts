import { useQuery } from '@tanstack/react-query';
import { GetNotificationsApiForm } from '../../interfaces/notification-controller';
import { getNotificationsApi } from '../../apis/notification-controller';

/**
 *
 * GET /api/notifications
 * Hook: useGetNotifications
 */
export const useGetNotifications = (data?: GetNotificationsApiForm) => {
  return useQuery({
    queryKey: ['getNotifications', data],
    queryFn: () => getNotificationsApi(data),
    enabled: true,
    select: (data) => data?.data?.result ?? [],
    // meta: { showSpinner: false },
  });
};
