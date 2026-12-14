import { useQuery } from '@tanstack/react-query';
import { NotificationForm } from '../../interfaces/알림';
import { getNotificationsApi } from '../../apis/알림';

/** 알림 목록 queryKey — SSE 수신 시 invalidate */
export const GET_NOTIFICATIONS_QUERY_KEY = ['getNotifications'] as const;

/**
 * 알림 목록 조회
 * GET /api/notifications
 * Hook: useGetNotifications
 */
// @preserve-start
export const useGetNotifications = (enabled = true) => {
  return useQuery({
    queryKey: GET_NOTIFICATIONS_QUERY_KEY,
    queryFn: () => getNotificationsApi(),
    enabled,
    select: (res) =>
      (res?.data?.result ?? []) as NotificationForm[],
  });
};
// @preserve-end
