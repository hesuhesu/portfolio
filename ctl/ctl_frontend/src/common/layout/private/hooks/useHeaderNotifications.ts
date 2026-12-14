/**
 * @file 헤더 알림 패널 데이터 hook
 * @description 목록 조회 · SSE · 읽음/삭제 mutation
 * @see features/HeaderAlarmPanel.tsx
 */
import { useCallback } from 'react';
import { useGetNotifications } from '../../../../hooks/알림/useGetNotifications';
import { usePatchNotificationsNotificationIdRead } from '../../../../hooks/알림/usePatchNotificationsNotificationIdRead';
import { useDeleteNotificationsNotificationId } from '../../../../hooks/알림/useDeleteNotificationsNotificationId';
import { useModal } from '../../../hooks/useModal';
import { useNotificationSse } from '../../../hooks/useNotificationSse';
import { authCheck } from '../../../utils/authCheck';
import {
  countUnreadNotifications,
  HeaderNotificationItem,
} from './headerNotificationUtils';

/**
 * PrivateLayout Header 알림 영역 — API·SSE·미읽음 건수
 */
export const useHeaderNotifications = () => {
  const isAuthenticated = !!authCheck();
  const { handleModal } = useModal();
  const modalDepth = 8;
  const {
    data: notifications = [],
    isFetched,
    isLoading,
  } = useGetNotifications(isAuthenticated);

  useNotificationSse(isAuthenticated);

  const items: HeaderNotificationItem[] = notifications;
  const unreadCount = countUnreadNotifications(notifications);
  const isCountReady = isFetched;

  const { mutate: markAsRead, isPending: isReadPending } =
    usePatchNotificationsNotificationIdRead();
  const { mutate: deleteNotification, isPending: isDeletePending } =
    useDeleteNotificationsNotificationId();

  /** 삭제 전 확인 모달 — 확인 시에만 DELETE 호출 */
  const confirmDeleteNotification = useCallback(
    (notificationId: number) => {
      handleModal({
        isOpen: true,
        contents: '삭제하시겠습니까?',
        type: 'select',
        depth: modalDepth,
        callback: () => {
          deleteNotification({ notificationId });
        },
      });
    },
    [deleteNotification, handleModal],
  );

  return {
    items,
    unreadCount,
    isCountReady,
    isLoading,
    isFetched,
    markAsRead,
    confirmDeleteNotification,
    isReadPending,
    isDeletePending,
  };
};
