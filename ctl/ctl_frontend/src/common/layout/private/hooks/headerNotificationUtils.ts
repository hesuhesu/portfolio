/**
 * @file 헤더 알림 표시용 데이터 조립
 * @description GET /api/notifications 목록 필드 + 미읽음 건수 · 타입 분기
 */
import {
  NotificationForm,
  NotificationTypeCode,
} from '../../../../interfaces/알림';

/** 헤더 알림 카드 1건 */
export type HeaderNotificationItem = NotificationForm;

/**
 * 미읽음 건수 — isRead === false 만 집계
 */
export const countUnreadNotifications = (
  notifications: NotificationForm[],
): number =>
  notifications.filter((item) => item.isRead === false).length;

/** 요청자 표시 — 발신자(sender) 우선, 없으면 `-` */
export const getNotificationRequesterName = (
  item: NotificationForm,
): string => item.senderName?.trim() || '-';

/** 검증 알림 여부 */
export const isVerifyAlarmNotification = (
  item: NotificationForm,
): boolean => item.type === 'VERIFY_ALARM';

/** 알림 타입 라벨 */
export const getNotificationTypeLabel = (
  item: NotificationForm,
): string | null => {
  const type = item.type as NotificationTypeCode | undefined;
  if (type === 'VERIFY_ALARM') return '검증 알림';
  if (type === 'NEED_APPROVE') return '승인 요청';
  return null;
};
