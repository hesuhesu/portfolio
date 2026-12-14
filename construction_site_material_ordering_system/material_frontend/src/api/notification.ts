import { DefaultResType } from '../common/types/response';
import { baseApi } from '../common/utils/axiosConfig';

const url = '/api/notification';

/**
 * 알림 리스트 조회
 * GET /api/notification/list
 */
export async function getNotificationListApi(): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/list`);
  } catch (err: any) {
    return err?.response;
  }
}

/**
 * 알림 읽음 처리
 * POST /api/notification/{id}
 */
export async function postNotificationIdApi(
  id: number | null,
): Promise<DefaultResType> {
  try {
    return await baseApi.post(`${url}/${id}`);
  } catch (err: any) {
    return err?.response;
  }
}
