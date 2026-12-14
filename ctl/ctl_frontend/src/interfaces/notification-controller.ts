import dayjs from 'dayjs';

/**
 *  - 요청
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
 *  - 요청
 * GET /api/notifications
 */
export interface GetNotificationsApiForm {}

/**
 *  - 응답
 * GET /api/notifications
 */
export interface GetNotificationsForm {
  id?: number;
  createdAt?: string;
  progressStatusId?: number;
  isRead?: boolean;
  receiverId?: number;
  senderId?: number;
}
