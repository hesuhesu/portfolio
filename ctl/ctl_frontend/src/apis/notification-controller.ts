import {
  GetNotificationsApiForm,
  PatchNotificationsNotificationIdReadApiForm,
} from '../interfaces/notification-controller';
import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

/**
 *
 * PATCH /api/notifications/{notificationId}/read
 */
export async function patchNotificationsNotificationIdReadApi(
  data?: PatchNotificationsNotificationIdReadApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.patch(
      `/api/notifications/${data?.notificationId}/read`,
      {
        ...queryConfig,
      },
    );
  } catch (err: any) {
    throw err.response;
  }
}

/**
 *
 * GET /api/notifications
 */
export async function getNotificationsApi(
  data?: GetNotificationsApiForm,
): Promise<DefaultResType> {
  try {
    const queryConfig = {};

    return await baseApi.get(`/api/notifications`, {
      ...queryConfig,
    });
  } catch (err: any) {
    throw err.response;
  }
}
