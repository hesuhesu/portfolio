import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PatchNotificationsNotificationIdReadApiForm } from '../../interfaces/notification-controller';
import { patchNotificationsNotificationIdReadApi } from '../../apis/notification-controller';
import { useModal } from '../../common/hooks/useModal';
import useGoToNavigation from '../../common/hooks/useGoToNavigation';

/**
 *
 * PATCH /api/notifications/{notificationId}/read
 * Hook: usePatchNotificationsNotificationIdRead
 */
export const usePatchNotificationsNotificationIdRead = (depth: number = 8) => {
  const qc = useQueryClient();
  const { handleModal, resetModal, alertModal, errorModal } = useModal();
  const { goToNavigation } = useGoToNavigation();

  return useMutation({
    mutationFn: (data?: PatchNotificationsNotificationIdReadApiForm) =>
      patchNotificationsNotificationIdReadApi(data),

    onSuccess: (res) => {
      // qc.invalidateQueries({ queryKey: [''] });
      alertModal(res?.data?.message ?? '', depth);
    },
    onError: (err: any) => {
      errorModal(err?.data?.message ?? '에러가 발생했습니다.', depth);
    },
  });
};
