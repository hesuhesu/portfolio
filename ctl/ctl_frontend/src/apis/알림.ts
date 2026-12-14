import {
  DeleteNotificationsNotificationIdApiForm,
  PatchNotificationsNotificationIdReadApiForm,
} from '../interfaces/알림';
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

/**
 * 알림 목록 조회
 * GET /api/notifications
 */
export async function getNotificationsApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get('/api/notifications');
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 알림 읽음 처리
 * PATCH /api/notifications/{notificationId}/read
 */
export async function patchNotificationsNotificationIdReadApi(
  data?: PatchNotificationsNotificationIdReadApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.patch(
      `/api/notifications/${data?.notificationId}/read`,
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 * 알림 삭제
 * DELETE /api/notifications/{notificationId}
 */
export async function deleteNotificationsNotificationIdApi(
  data?: DeleteNotificationsNotificationIdApiForm,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`/api/notifications/${data?.notificationId}`);
  } catch (err: any) {
    throw err.response;
  }
}
