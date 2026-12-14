/**
 * @file 알림 API 타입
 * @description GET /api/notifications · PATCH read · DELETE
 */

/** 알림 타입 — NotificationType */
export type NotificationTypeCode = 'NEED_APPROVE' | 'VERIFY_ALARM';

/**
 * 알림 목록 조회 - 응답 항목
 * GET /api/notifications
 */
export interface NotificationForm {
  id?: number;
  createdAt?: string;
  progressStatusId?: number;
  isRead?: boolean;
  receiverId?: number;
  senderId?: number;
  /** 알림 상세 메시지 — VERIFY_ALARM 등 */
  description?: string;
  /** NEED_APPROVE | VERIFY_ALARM */
  type?: NotificationTypeCode | string;
  /** 요청자 이름 — GET /api/notifications join */
  senderName?: string;
  billOfLandingNumber?: string;
  invoiceNo?: string;
  requestDate?: string;
  status?: string;
  isEmergency?: boolean;
  approverName?: string;
  approverPosition?: string;
}

/**
 * 알림 읽음 처리 - 요청
 * PATCH /api/notifications/{notificationId}/read
 */
export interface PatchNotificationsNotificationIdReadApiForm {
  notificationId: string | number | null;
}

export const defaultPatchNotificationsNotificationIdReadApiForm: PatchNotificationsNotificationIdReadApiForm =
  {
    notificationId: '',
  };

/**
 * 알림 삭제 - 요청
 * DELETE /api/notifications/{notificationId}
 */
export interface DeleteNotificationsNotificationIdApiForm {
  notificationId: string | number | null;
}

export const defaultDeleteNotificationsNotificationIdApiForm: DeleteNotificationsNotificationIdApiForm =
  {
    notificationId: '',
  };
