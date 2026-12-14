import { DefaultResType } from '../../common/types/response';
import { baseApi } from '../../common/utils/axiosConfig';

const url = 'api/alert';

export async function deleteAlertListAlertIdApi(
  alertId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.delete(`${url}/list/${alertId}`);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getAlertPopperApi(
  emptyQueueSize: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/popper`, {
      params: {
        emptyQueueSize: emptyQueueSize,
      },
    });
  } catch (err: any) {
    throw err?.response;
  }
}

/** 하단 토스트 popper 대기분(is_show=false) 일괄 표시 처리 — 읽음/배지는 변경하지 않음 */
export async function putAlertPopperDismissAllApi(): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/popper/dismiss-all`);
  } catch (err: any) {
    throw err?.response;
  }
}

export async function getAlertListApi(pageNo: number): Promise<DefaultResType> {
  try {
    return await baseApi.get(`${url}/list`, {
      params: {
        limit: 10,
        pageNo: pageNo,
      },
    });
  } catch (err: any) {
    throw err?.response;
  }
}

export async function putAlertListAlertIdApi(
  alertId: number,
): Promise<DefaultResType> {
  try {
    return await baseApi.put(`${url}/list/${alertId}`, {});
  } catch (err: any) {
    throw err?.response;
  }
}
