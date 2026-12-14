import { useMutation, useQueryClient } from '@tanstack/react-query';
import { DeleteNotificationsNotificationIdApiForm } from '../../interfaces/알림';
import { deleteNotificationsNotificationIdApi } from '../../apis/알림';
import { useModal } from '../../common/hooks/useModal';
import { GET_NOTIFICATIONS_QUERY_KEY } from './useGetNotifications';

/**
 * 알림 삭제
 * DELETE /api/notifications/{notificationId}
 * Hook: useDeleteNotificationsNotificationId
 */
// @preserve-start
export const useDeleteNotificationsNotificationId = (depth: number = 8) => {
  const qc = useQueryClient();
  const { errorModal } = useModal();

  return useMutation({
    mutationFn: async (data?: DeleteNotificationsNotificationIdApiForm) => {
      const res = await deleteNotificationsNotificationIdApi(data);
      if (res?.data?.code !== '0000') {
        throw new Error(res?.data?.message ?? '삭제에 실패했습니다.');
      }
      return res;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: GET_NOTIFICATIONS_QUERY_KEY });
    },
    onError: (err: unknown) => {
      const message =
        err instanceof Error
          ? err.message
          : ((err as { data?: { message?: string } })?.data?.message ??
            '에러가 발생했습니다.');
      errorModal(message, depth);
    },
  });
};
// @preserve-end
